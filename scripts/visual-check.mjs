import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';

const chromePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const targetUrl = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173';
const debugPort = Number(process.env.CDP_PORT || 9339);
const profileDir = `/private/tmp/codex-portfolio-cdp-${debugPort}`;

const cases = [
  { name: 'desktop', width: 1440, height: 900, mobile: false, scale: 1 },
  { name: 'mobile', width: 390, height: 844, mobile: true, scale: 2 },
];

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--enable-unsafe-swiftshader',
    '--use-angle=swiftshader',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-extensions',
    '--disable-sync',
    '--metrics-recording-only',
    '--disable-default-apps',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    'about:blank',
  ],
  { stdio: ['ignore', 'ignore', 'pipe'] }
);

let stderr = '';
chrome.stderr.on('data', (chunk) => {
  stderr += chunk.toString();
});

try {
  const page = await openPage();
  const client = await connect(page.webSocketDebuggerUrl);

  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Network.enable');
  await client.send('Log.enable');

  const browserIssues = [];
  client.on('Runtime.exceptionThrown', (event) => browserIssues.push(event.exceptionDetails?.text || 'Runtime exception'));
  client.on('Runtime.consoleAPICalled', (event) => {
    if (event.type === 'error') {
      browserIssues.push(event.args?.map((arg) => arg.value || arg.description).join(' ') || 'Console error');
    }
  });
  client.on('Network.loadingFailed', (event) => {
    browserIssues.push(`${event.type || 'resource'} failed: ${event.errorText || 'unknown error'}`);
  });
  client.on('Log.entryAdded', (event) => {
    if (event.entry?.level === 'error') browserIssues.push(event.entry.text);
  });

  for (const viewport of cases) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: viewport.scale,
      mobile: viewport.mobile,
    });

    await client.send('Page.navigate', { url: `${targetUrl}?qa=${viewport.name}-${Date.now()}` });
    await waitForReady(client, viewport.name, browserIssues);

    const pixelCheck = await evaluate(client, pixelExpression());
    const layoutCheck = await evaluate(client, layoutExpression());

    if (!pixelCheck.hidden) throw new Error(`${viewport.name}: loading fallback is still visible.`);
    if (pixelCheck.brightRatio < 0.015) {
      throw new Error(`${viewport.name}: canvas looks too blank (${pixelCheck.brightRatio}).`);
    }
    if (layoutCheck.horizontalOverflow > 2) {
      throw new Error(`${viewport.name}: horizontal overflow ${layoutCheck.horizontalOverflow}px.`);
    }

    const screenshot = await client.send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: false,
    });
    await writeFile(`${viewport.name}-preview.png`, Buffer.from(screenshot.data, 'base64'));

    console.log(
      `${viewport.name}: ${pixelCheck.width}x${pixelCheck.height} canvas, ` +
        `${Math.round(pixelCheck.brightRatio * 1000) / 10}% lit pixels, ` +
        `${layoutCheck.horizontalOverflow}px horizontal overflow`
    );
  }

  if (browserIssues.length) {
    throw new Error(`Browser issues:\n${browserIssues.slice(0, 6).join('\n')}`);
  }
} finally {
  chrome.kill('SIGTERM');
}

async function openPage() {
  await waitForEndpoint(`http://127.0.0.1:${debugPort}/json/version`);
  const response = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' });
  if (!response.ok) throw new Error(`Could not open CDP page: ${response.status}`);
  return response.json();
}

async function waitForEndpoint(url) {
  const started = Date.now();
  while (Date.now() - started < 10000) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      await delay(150);
    }
  }
  throw new Error(`Chrome did not expose ${url}.\n${stderr}`);
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  const listeners = new Map();
  let id = 0;

  ws.addEventListener('message', (message) => {
    const payload = JSON.parse(message.data);
    if (payload.id && pending.has(payload.id)) {
      const { resolve, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message));
      else resolve(payload.result || {});
      return;
    }

    const callbacks = listeners.get(payload.method) || [];
    callbacks.forEach((callback) => callback(payload.params || {}));
  });

  return new Promise((resolve, reject) => {
    ws.addEventListener('open', () => {
      resolve({
        on(method, callback) {
          listeners.set(method, [...(listeners.get(method) || []), callback]);
        },
        send(method, params = {}) {
          id += 1;
          return new Promise((sendResolve, sendReject) => {
            pending.set(id, { resolve: sendResolve, reject: sendReject });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
      });
    });
    ws.addEventListener('error', () => reject(new Error('CDP websocket failed.')));
  });
}

async function waitForReady(client, label, browserIssues) {
  const started = Date.now();
  while (Date.now() - started < 30000) {
    const ready = await evaluate(client, 'window.__PORTFOLIO_READY === true');
    if (ready) return;
    await delay(250);
  }
  const diagnostics = await evaluate(
    client,
    `(() => ({
      url: location.href,
      readyState: document.readyState,
      title: document.title,
      fallbackHidden: document.querySelector('#scene-fallback')?.hidden,
      bodyText: document.body?.innerText?.slice(0, 240),
      scriptCount: document.scripts.length,
      canvasSize: (() => {
        const canvas = document.querySelector('#portfolio-scene');
        return canvas ? [canvas.clientWidth, canvas.clientHeight] : null;
      })()
    }))()`
  );
  throw new Error(
    `${label}: timed out waiting for a rendered Three.js frame.\n` +
      `Diagnostics: ${JSON.stringify(diagnostics)}\n` +
      `Browser issues: ${browserIssues.slice(0, 10).join(' | ')}`
  );
}

async function evaluate(client, expression) {
  const result = await client.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });

  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || 'Evaluation failed.');
  return result.result.value;
}

function pixelExpression() {
  return `(() => {
    const canvas = document.querySelector('#portfolio-scene');
    const fallback = document.querySelector('#scene-fallback');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const width = gl.drawingBufferWidth;
    const height = gl.drawingBufferHeight;
    const pixel = new Uint8Array(4);
    const stepX = Math.max(1, Math.floor(width / 90));
    const stepY = Math.max(1, Math.floor(height / 90));
    let bright = 0;
    let total = 0;
    for (let y = 0; y < height; y += stepY) {
      for (let x = 0; x < width; x += stepX) {
        gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        if (pixel[3] > 0 && pixel[0] + pixel[1] + pixel[2] > 28) bright += 1;
        total += 1;
      }
    }
    return { width, height, hidden: fallback.hidden, brightRatio: bright / total };
  })()`;
}

function layoutExpression() {
  return `(() => ({
    horizontalOverflow: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth
  }))()`;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
