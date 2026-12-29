// ─── Data ───────────────────────────────────────────────────────────────────
const EMAIL = 'sanyamsingla20@gmail.com';
const DEMO_URL = 'https://billsetu-demo.vercel.app';
const GITHUB_URL = 'https://github.com/sanyam2509-tech';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sanyam-singla-391a84290/';

const PROJECTS = [
  {
    id: 'billsetu',
    key: '1',
    title: 'BillSetu POS',
    type: 'Offline-First Desktop + Cloud',
    year: '2026',
    status: 'v1.5.6 · Live (1 Store, 5 Floors)',
    subtitle: 'Sole Builder · Private Production Repo',
    constraint:
      'A 5-floor retail store cannot let flaky Wi-Fi freeze checkout, browser print dialogs are too slow for counter queues, and shoppers need one unified payment at exit.',
    solution:
      'Local SQLite persistence with a retryable idempotent outbox into Supabase Realtime, zero-dialog raw ESC/POS & 2-up TSPL printing, Code-39 M<10digits> floor slips, and offline 6-digit TOTP owner approvals.',
    tags: ['Electron 35', 'React 19', 'TypeScript', 'SQLite', 'Supabase Realtime', 'ESC/POS', 'TSPL'],
    poster: './assets/billsetu-poster.jpg',
    links: [
      { label: 'Interactive Case Study', href: DEMO_URL, primary: true },
      { label: 'Floor POS Demo', href: `${DEMO_URL}/#/pos` },
      { label: 'Owner Dashboard', href: `${DEMO_URL}/#/owner` },
    ],
    diagram: [
      { label: 'Floor POS', sub: 'Electron + SQLite', accent: false },
      { label: 'Outbox Sync', sub: 'Supabase Realtime', accent: true },
      { label: 'Main Counter', sub: 'Code-39 Slip Merge', accent: false },
      { label: 'Owner Portal', sub: 'Approvals + Health', accent: false },
    ],
  },
  {
    id: 'photofinder',
    key: '2',
    title: 'Photo Finder (Face AI)',
    type: 'Face AI & pgvector',
    year: '2026',
    status: '360+ Photos · ₹0 Cost',
    subtitle: 'Personal Google Drive Face Embeddings',
    constraint:
      'Finding specific people across hundreds of Google Drive photos without paying for managed vector databases or GPU hosting.',
    solution:
      'Indexed 360+ personal photos into facial-recognition embeddings stored inside Supabase pgvector free tier for fast selfie-to-photo similarity search.',
    tags: ['Python', 'Face Embeddings', 'Google Drive API', 'Supabase', 'pgvector'],
    links: [
      { label: 'Live Demo', href: 'https://sanyam2509-tech.github.io/Face_Recongnition/', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/Face_Recongnition' },
    ],
    diagram: [
      { label: 'Google Drive', sub: 'Event Galleries', accent: false },
      { label: 'Face Encoder', sub: 'Python Embeddings', accent: true },
      { label: 'pgvector DB', sub: 'Supabase Free Tier', accent: false },
      { label: 'Instant Match', sub: '₹0 Infra Cost', accent: false },
    ],
  },
  {
    id: 'aacleaner',
    key: '3',
    title: 'AA Response Cleaner',
    type: 'Fintech Data Infra',
    year: '2025',
    status: 'Live Demo',
    subtitle: 'Indian Account Aggregator Normalizer',
    constraint:
      'Account Aggregator JSON feeds from different banks and FIPs arrive deeply nested with inconsistent keys that break downstream analytics.',
    solution:
      'Node.js & Express transformation pipeline normalizing messy raw payloads into clean, predictable bank, card, demat, and holdings schemas.',
    tags: ['Node.js', 'Express', 'JSON Schemas', 'Gemini API'],
    links: [
      { label: 'Live Demo', href: 'https://sanyam2509-tech.github.io/AA-Framework-/', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/AA-Framework-' },
    ],
    diagram: [
      { label: 'Raw AA JSON', sub: 'Multi-FIP Feeds', accent: false },
      { label: 'Schema Map', sub: 'Express Normalizer', accent: true },
      { label: 'Typed Output', sub: 'Bank / Demat / Card', accent: false },
    ],
  },
  {
    id: 'finsight',
    key: '4',
    title: 'FinSight Autonomy',
    type: 'Multi-Agent AI',
    year: '2026',
    status: 'Open Source',
    subtitle: 'LangGraph Autonomous Market Analyst',
    constraint:
      'Single-prompt LLM summaries miss conflicting market signals and struggle to produce structured, verifiable research output.',
    solution:
      'FastAPI backend orchestrating multi-agent LangGraph nodes with Gemini to ingest market events, cross-check context, and emit decision-ready briefs.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'Gemini API'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/sanyam2509-tech/finsight-autonomy', primary: true },
    ],
    diagram: [
      { label: 'Market Events', sub: 'Incoming Signals', accent: false },
      { label: 'LangGraph', sub: 'Multi-Agent Graph', accent: true },
      { label: 'Brief Output', sub: 'Structured Analysis', accent: false },
    ],
  },
  {
    id: 'eventos',
    key: '5',
    title: 'EventOS AI',
    type: 'AI Productivity',
    year: '2026',
    status: 'Live on Vercel',
    subtitle: 'Idea-to-Execution Workspace Generator',
    constraint:
      'Organizers spend hours turning one rough event prompt into timelines, task checklists, and social announcements across disconnected tools.',
    solution:
      'Next.js 16 + React 19 application piping structured Gemini outputs into an editable, single-view execution workspace.',
    tags: ['Next.js 16', 'React 19', 'Gemini API', 'Tailwind CSS'],
    links: [
      { label: 'Live Demo', href: 'https://forge-force-ten.vercel.app', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/Event-OS-AI' },
    ],
    diagram: [
      { label: 'Event Brief', sub: 'Raw User Prompt', accent: false },
      { label: 'Gemini Struct', sub: 'Typed JSON Output', accent: true },
      { label: 'Workspace', sub: 'Timeline + Copy Kit', accent: false },
    ],
  },
  {
    id: 'healthvault',
    key: '6',
    title: 'HealthVault AI',
    type: 'Health AI',
    year: '2025',
    status: 'Live on Firebase',
    subtitle: 'Lab Report Extraction & Summaries',
    constraint:
      'Patients receive dense medical lab PDFs full of raw numbers without clear context on which values are abnormal or how to brief a doctor.',
    solution:
      'Firebase-backed ingestion app extracting structured test markers, flagging out-of-range metrics in plain language, and formatting doctor-shareable summaries.',
    tags: ['React', 'Firebase', 'Structured Extraction', 'Health AI'],
    links: [
      { label: 'Live Demo', href: 'https://healthvault-ai-65304.web.app/', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/HealthAi' },
    ],
    diagram: [
      { label: 'Lab Report', sub: 'Upload / Ingest', accent: false },
      { label: 'Parser Engine', sub: 'Marker Extraction', accent: true },
      { label: 'Doctor Brief', sub: 'Flags + Summary', accent: false },
    ],
  },
  {
    id: 'psp',
    key: '7',
    title: 'PSP Mentorship Dashboard',
    type: 'TA Tooling & Analytics',
    year: '2026',
    status: 'Live Demo',
    subtitle: 'Built Alongside Teaching Assistant Role',
    constraint:
      'Tracking mentee progress, attendance dips, and subject KPIs across spreadsheets made spotting at-risk students slow.',
    solution:
      'React analytics dashboard highlighting at-risk banners, subject performance breakdowns, and leaderboard progress in one view.',
    tags: ['React', 'JavaScript', 'Analytics', 'Mentorship'],
    links: [
      { label: 'Live Demo', href: 'https://sanyam2509-tech.github.io/psp-dashboard/', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/psp-dashboard' },
    ],
    diagram: [
      { label: 'Mentee Logs', sub: 'Subject Scores', accent: false },
      { label: 'KPI Engine', sub: 'Risk Detection', accent: true },
      { label: 'TA View', sub: 'Alerts + Rankings', accent: false },
    ],
  },
  {
    id: 'aurum',
    key: '8',
    title: 'Aurum AI',
    type: 'AI Finance',
    year: '2026',
    status: 'Live on Vercel',
    subtitle: 'Context-Aware Personal Money Assistant',
    constraint:
      'Generic budgeting calculators ignore user-specific goals, credit context, and investment horizons.',
    solution:
      'Interactive finance dashboard combining goal planning, budget allocation, and chat-based money guidance.',
    tags: ['Finance AI', 'Dashboard', 'Vercel'],
    links: [
      { label: 'Live Demo', href: 'https://aurum-ai-lime.vercel.app', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/Aurum-Ai' },
    ],
    diagram: [
      { label: 'User Context', sub: 'Goals + Budgets', accent: false },
      { label: 'AI Planner', sub: 'Guided Analysis', accent: true },
      { label: 'Dashboard', sub: 'Actionable View', accent: false },
    ],
  },
  {
    id: 'coaching',
    key: '9',
    title: 'Executive Coaching Portal',
    type: 'Client Web App',
    year: '2026',
    status: 'Live on Vercel',
    subtitle: 'Responsive Marketing & Booking Site',
    constraint:
      'Needed a polished, fast-loading web presence with clear service tiers and direct consultation booking.',
    solution:
      'Clean React landing portal deployed on Vercel with interactive sections and smooth booking flow.',
    tags: ['React', 'JavaScript', 'UI/UX', 'Vercel'],
    links: [
      { label: 'Live Demo', href: 'https://sarah-chen-coaching.vercel.app', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/sarah-chen-coaching' },
    ],
    diagram: [
      { label: 'Services UI', sub: 'React Sections', accent: false },
      { label: 'Booking Flow', sub: 'Lead Capture', accent: true },
      { label: 'Vercel Edge', sub: 'Fast Delivery', accent: false },
    ],
  },
];

// ─── Web Audio Optional Tactile SFX (Off by default!) ────────────────────────
let sfxEnabled = false;
let audioCtx = null;

function ensureAudio() {
  if (!sfxEnabled) return null;
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctor();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playBeep(freq = 880, dur = 0.045, gainVal = 0.04) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(gainVal, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}

function playPrinterFeedSfx() {
  if (!sfxEnabled) return;
  [0, 70, 140, 210, 280].forEach((delay, idx) => {
    window.setTimeout(() => playBeep(idx % 2 === 0 ? 1120 : 940, 0.032, 0.024), delay);
  });
}

const sfxToggle = document.getElementById('sfx-toggle');
const sfxLabel = document.getElementById('sfx-label');
const sfxIcon = document.getElementById('sfx-icon');
if (sfxToggle) {
  sfxToggle.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    sfxToggle.setAttribute('aria-pressed', String(sfxEnabled));
    if (sfxLabel) sfxLabel.textContent = sfxEnabled ? 'SFX On' : 'Muted';
    if (sfxIcon) {
      sfxIcon.innerHTML = sfxEnabled
        ? '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>'
        : '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M17 9l-4 6M13 9l4 6"/>';
    }
    if (sfxEnabled) playBeep(980, 0.06, 0.04);
  });
}

// ─── Toast + Copy Helper ────────────────────────────────────────────────────
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyEmail() {
  playBeep(1240, 0.04, 0.03);
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast(`Copied ${EMAIL}`);
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}

document.querySelectorAll('[data-copy]').forEach((el) => {
  el.addEventListener('click', () => void copyEmail());
});

// ─── Pointer-Reactive Drafting Grid Canvas ──────────────────────────────────
const bgCanvas = document.getElementById('bg-grid');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (bgCanvas && bgCanvas.getContext) {
  const ctx = bgCanvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pointerX = -9999;
  let pointerY = -9999;
  let rafId = null;

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = Math.floor(w * dpr);
    bgCanvas.height = Math.floor(h * dpr);
    bgCanvas.style.width = `${w}px`;
    bgCanvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const step = 34;
    const radius = 190;
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        const dx = x - pointerX;
        const dy = y - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && !reducedMotion) {
          const strength = 1 - dist / radius;
          ctx.fillStyle = `rgba(45, 212, 191, ${0.14 + strength * 0.42})`;
          const r = 1 + strength * 1.4;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
          ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
        }
      }
    }
    rafId = null;
  };

  const scheduleDraw = () => {
    if (rafId == null && !document.hidden) {
      rafId = window.requestAnimationFrame(draw);
    }
  };

  window.addEventListener('resize', resize);
  if (!reducedMotion) {
    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      scheduleDraw();
    }, { passive: true });
    document.addEventListener('pointerleave', () => {
      pointerX = -9999;
      pointerY = -9999;
      scheduleDraw();
    });
  }
  resize();
}

// ─── Crisp Deterministic SVG Barcode Generator ──────────────────────────────
function buildBarcodeSvg(code) {
  const widths = [2, 1, 3, 1, 2, 1, 1, 2, 3, 2, 1, 1, 2, 3, 1, 2];
  let x = 4;
  let bars = '';
  const seed = code.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 0);
  const total = 44;
  for (let i = 0; i < total; i += 1) {
    const bw = widths[(i + seed) % widths.length];
    if (i % 2 === 0) {
      bars += `<rect x="${x}" y="0" width="${bw}" height="44" fill="#14161a"/>`;
    }
    x += bw + 1.5;
  }
  return `<svg viewBox="0 0 ${Math.ceil(x + 4)} 44" aria-hidden="true">${bars}</svg>`;
}

// ─── Thermal Receipt Printer ────────────────────────────────────────────────
const receiptPaper = document.getElementById('receipt-paper');
const receiptInner = document.getElementById('receipt-inner');
const printerLed = document.getElementById('printer-led');
let currentReceiptMode = 'candidate';
let printCount = 1;

function formatISTTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date()).toUpperCase();
  } catch {
    return 'IST LIVE';
  }
}

function renderReceiptContent(mode) {
  if (!receiptInner) return;
  const slipNo = `SS-${String(printCount).padStart(4, '0')}`;
  const ts = formatISTTime();

  if (mode === 'pos') {
    receiptInner.innerHTML = `
      <div class="rcpt-head">
        <div class="rcpt-title">KAVERI MEGA MART</div>
        <div class="rcpt-sub">BillSetu v1.5.6 · Sample ESC/POS Slip</div>
        <div class="rcpt-sub">${ts} · F1 · #2026-27/APP-0104</div>
      </div>
      <div class="rcpt-row"><span>Cotton Kurta (L) ×1</span><strong>₹1,199</strong></div>
      <div class="rcpt-row"><span>Silk Blend Saree ×1</span><strong>₹2,650</strong></div>
      <div class="rcpt-sep"></div>
      <div class="rcpt-row"><span>MRP Total</span><span>₹4,798</span></div>
      <div class="rcpt-row"><span>Customer Savings</span><strong>-₹949</strong></div>
      <div class="rcpt-row"><span>GRAND TOTAL</span><strong>₹3,849</strong></div>
      <div class="rcpt-sep"></div>
      <div class="rcpt-row"><span>SYNC</span><strong>SQLITE &rarr; SUPABASE</strong></div>
      <div class="rcpt-row"><span>STATUS</span><strong>PAY AT MAIN COUNTER</strong></div>
      <div class="rcpt-barcode">
        ${buildBarcodeSvg('M9000012345')}
        <div class="rcpt-code-label">*M9000012345*</div>
      </div>
      <div class="rcpt-stamp">DEMO DATA · NO PRINTER NEEDED</div>
    `;
    return;
  }

  receiptInner.innerHTML = `
    <div class="rcpt-head">
      <div class="rcpt-title">SANYAM SINGLA</div>
      <div class="rcpt-sub">Candidate Spec Tape · ${slipNo}</div>
      <div class="rcpt-sub">${ts} · INDIA</div>
    </div>
    <div class="rcpt-row"><span>INSTITUTION</span><strong>SCALER + BITS '29</strong></div>
    <div class="rcpt-row"><span>YEAR</span><strong>2ND YEAR · B.SC CS</strong></div>
    <div class="rcpt-sep"></div>
    <div class="rcpt-row"><span>FLAGSHIP</span><strong>BILLSETU (5 FLOORS)</strong></div>
    <div class="rcpt-row"><span>STACK</span><strong>TS · PY · SQL · AI</strong></div>
    <div class="rcpt-row"><span>ARC VP</span><strong>300–350 STUDENTS</strong></div>
    <div class="rcpt-row"><span>TA ROLE</span><strong>38 STUDENTS MENTORED</strong></div>
    <div class="rcpt-row"><span>AWARD</span><strong>ROBO RACE #1 ('26)</strong></div>
    <div class="rcpt-sep"></div>
    <div class="rcpt-row"><span>AVAILABILITY</span><strong>2027 INTERN / FREELANCE</strong></div>
    <div class="rcpt-barcode">
      ${buildBarcodeSvg('SANYAM-2027-HIRE')}
      <div class="rcpt-code-label">*SANYAM-2027*</div>
    </div>
    <div class="rcpt-stamp">STATUS: READY TO SHIP</div>
  `;
}

function feedReceipt(mode = currentReceiptMode, animate = true) {
  currentReceiptMode = mode;
  document.querySelectorAll('[data-receipt-mode]').forEach((btn) => {
    const active = btn.getAttribute('data-receipt-mode') === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  printCount += 1;
  renderReceiptContent(mode);

  if (animate && receiptPaper && !reducedMotion) {
    receiptPaper.classList.remove('feeding');
    void receiptPaper.offsetWidth;
    receiptPaper.classList.add('feeding');
    receiptPaper.addEventListener(
      'animationend',
      () => receiptPaper.classList.remove('feeding'),
      { once: true }
    );
    if (printerLed) {
      printerLed.classList.add('busy');
      window.setTimeout(() => printerLed.classList.remove('busy'), 580);
    }
    playPrinterFeedSfx();
  }
}

document.querySelectorAll('[data-receipt-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.getAttribute('data-receipt-mode') || 'candidate';
    feedReceipt(mode, true);
  });
});

document.getElementById('reprint-btn')?.addEventListener('click', () => {
  feedReceipt(currentReceiptMode, true);
});

feedReceipt('candidate', false);

// ─── Blueprint Inspector (Projects + Dynamic SVG Architecture) ──────────────
const rail = document.getElementById('inspector-rail');
const stage = document.getElementById('inspector-stage');
let activeIdx = 0;

function escapeHtml(raw) {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildArchitectureSvg(nodes) {
  const count = nodes.length;
  const w = 720;
  const h = 112;
  const gap = 36;
  const boxW = Math.floor((w - 24 - gap * (count - 1)) / count);
  let markup = `<defs><marker id="bp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf"/></marker></defs>`;

  nodes.forEach((node, i) => {
    const x = 12 + i * (boxW + gap);
    const fill = node.accent ? '#0f2926' : '#131820';
    const stroke = node.accent ? '#2dd4bf' : '#2d3748';
    const titleColor = node.accent ? '#5eead4' : '#f3f4f1';
    markup += `
      <rect x="${x}" y="18" width="${boxW}" height="76" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
      <text x="${x + boxW / 2}" y="50" text-anchor="middle" fill="${titleColor}" font-size="13.5" font-weight="700" font-family="Bricolage Grotesque, sans-serif">${escapeHtml(node.label)}</text>
      <text x="${x + boxW / 2}" y="72" text-anchor="middle" fill="#a3adb8" font-size="12" font-family="JetBrains Mono, monospace">${escapeHtml(node.sub)}</text>
    `;
    if (i < count - 1) {
      const x1 = x + boxW + 2;
      const x2 = x + boxW + gap - 4;
      markup += `<line x1="${x1}" y1="56" x2="${x2}" y2="56" stroke="#2dd4bf" stroke-width="1.75" marker-end="url(#bp-arrow)"/>`;
    }
  });

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Architecture diagram">${markup}</svg>`;
}

function selectProject(index, focusRail = false) {
  activeIdx = (index + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[activeIdx];

  rail?.querySelectorAll('.rail-item').forEach((btn, idx) => {
    const active = idx === activeIdx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
    if (active && focusRail) btn.focus();
  });

  if (!stage) return;
  const actionsHtml = p.links
    .map(
      (l) =>
        `<a class="btn ${l.primary ? 'btn-mint' : 'btn-wire'}" style="height:35px;padding:0 13px;font-size:13px;" href="${escapeHtml(l.href)}" target="_blank" rel="noreferrer">${escapeHtml(l.label)}</a>`
    )
    .join('');

  const tagsHtml = p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('');
  const posterHtml = p.poster
    ? `<div class="stage-poster"><img src="${escapeHtml(p.poster)}" alt="${escapeHtml(p.title)} interface preview" /></div>`
    : '';

  stage.innerHTML = `
    <div class="stage-top">
      <div>
        <h3 class="stage-title">${escapeHtml(p.title)}</h3>
        <div class="stage-sub">${escapeHtml(p.year)} · ${escapeHtml(p.status)} · ${escapeHtml(p.subtitle)}</div>
      </div>
      <div class="stage-actions">${actionsHtml}</div>
    </div>
    <div class="stage-diagram">
      ${buildArchitectureSvg(p.diagram)}
      ${posterHtml}
    </div>
    <div class="stage-breakdown">
      <div class="bd-block">
        <h4>Constraint / Problem</h4>
        <p>${escapeHtml(p.constraint)}</p>
      </div>
      <div class="bd-block">
        <h4>Engineering Solution</h4>
        <p>${escapeHtml(p.solution)}</p>
      </div>
    </div>
    <div class="stage-tags">${tagsHtml}</div>
  `;
}

if (rail) {
  PROJECTS.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rail-item';
    btn.setAttribute('role', 'tab');
    btn.innerHTML = `
      <span>
        <span class="rail-title">${escapeHtml(p.title)}</span>
        <span class="rail-meta">${escapeHtml(p.type)} · ${escapeHtml(p.year)}</span>
      </span>
      <span class="rail-key">${escapeHtml(p.key)}</span>
    `;
    btn.addEventListener('click', () => {
      playBeep(760, 0.03, 0.02);
      selectProject(idx);
    });
    rail.append(btn);
  });
  selectProject(0);
}

// ─── Interactive Developer Terminal ─────────────────────────────────────────
const termOut = document.getElementById('terminal-out');
const termForm = document.getElementById('terminal-form');
const termInput = document.getElementById('terminal-input');
const cmdHistory = [];
let histPtr = -1;

function termPrint(text, cls = '') {
  if (!termOut) return;
  const line = document.createElement('div');
  line.className = `term-line ${cls}`.trim();
  line.textContent = text;
  termOut.append(line);
  termOut.scrollTop = termOut.scrollHeight;
}

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  cmdHistory.unshift(raw.trim());
  histPtr = -1;
  termPrint(`sanyam@pos:~$ ${raw.trim()}`, 'term-cmd');
  playBeep(640, 0.025, 0.02);

  if (cmd === 'clear') {
    if (termOut) termOut.innerHTML = '';
    return;
  }
  if (cmd === 'help') {
    termPrint('Available commands:', 'term-muted');
    termPrint('  whoami        -> identity, degree, club roles, win');
    termPrint('  ls            -> list shipped builds');
    termPrint('  cat billsetu  -> open BillSetu blueprint & specs');
    termPrint('  scan          -> print sample BillSetu receipt on thermal rig');
    termPrint('  tape          -> print Candidate Spec Tape');
    termPrint('  demo          -> open BillSetu live browser demo');
    termPrint('  resume        -> open 1-page printable PDF resume');
    termPrint('  email         -> copy sanyamsingla20@gmail.com');
    termPrint('  clear         -> clear terminal buffer');
    return;
  }
  if (cmd === 'whoami') {
    termPrint('Sanyam Singla — 2nd-Year CS @ Scaler School of Tech & BITS Pilani (2029)');
    termPrint('Roles: Vice President, ARC (300–350 aspirants) · TA (38 students mentored)');
    termPrint('Award: 1st Place, Robo Race — Ascent\'26', 'term-amber');
    termPrint('Status: Open for 2027 paid internships & freelance builds.');
    return;
  }
  if (cmd === 'ls' || cmd === 'projects') {
    PROJECTS.forEach((p) => termPrint(`  [${p.key}] ${p.title.padEnd(28, ' ')} ${p.year}  (${p.type})`));
    termPrint('Tip: type "cat billsetu" or press keys 1–9.', 'term-muted');
    return;
  }
  if (cmd.startsWith('cat ')) {
    const target = cmd.slice(4).trim();
    const idx = PROJECTS.findIndex((p) => p.id.includes(target) || p.title.toLowerCase().includes(target));
    if (idx >= 0) {
      const p = PROJECTS[idx];
      selectProject(idx);
      termPrint(`${p.title} (${p.status})`, 'term-amber');
      termPrint(`  Constraint: ${p.constraint}`);
      termPrint(`  Solution:   ${p.solution}`);
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      termPrint(`No module matching "${target}". Try "ls".`, 'term-muted');
    }
    return;
  }
  if (cmd === 'scan' || cmd.startsWith('scan ')) {
    termPrint('Sending raw ESC/POS payload to THERMAL UNIT SS-2029...', 'term-amber');
    feedReceipt('pos', true);
    return;
  }
  if (cmd === 'tape' || cmd === 'print') {
    termPrint('Feeding fresh Candidate Spec Tape...', 'term-amber');
    feedReceipt('candidate', true);
    return;
  }
  if (cmd === 'demo') {
    termPrint(`Opening ${DEMO_URL} ...`, 'term-muted');
    window.open(DEMO_URL, '_blank', 'noopener,noreferrer');
    return;
  }
  if (cmd === 'resume') {
    termPrint('Opening ./resume.html ...', 'term-muted');
    window.location.href = './resume.html';
    return;
  }
  if (cmd === 'email' || cmd === 'contact') {
    void copyEmail();
    termPrint(`Copied ${EMAIL} to clipboard.`, 'term-amber');
    return;
  }
  termPrint(`Unknown command: "${cmd}". Type "help" to see valid commands.`, 'term-muted');
}

termPrint('Booted sanyam.sys v2.0 — type "help" or click any chip below.', 'term-muted');
termPrint('Flagship loaded: BillSetu v1.5.6 (live across 5 floors in 1 store).');
termPrint('Tip: press ⌘K / Ctrl+K anywhere to jump fast.', 'term-amber');

termForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!termInput) return;
  runCommand(termInput.value);
  termInput.value = '';
});

termInput?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
    e.preventDefault();
    histPtr = Math.min(histPtr + 1, cmdHistory.length - 1);
    termInput.value = cmdHistory[histPtr];
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    histPtr = Math.max(histPtr - 1, -1);
    termInput.value = histPtr >= 0 ? cmdHistory[histPtr] : '';
  }
});

document.querySelectorAll('[data-cmd]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const c = btn.getAttribute('data-cmd');
    if (c) runCommand(c);
  });
});

// ─── Mobile Nav ─────────────────────────────────────────────────────────────
const mobileBtn = document.getElementById('mobile-menu-btn');
const topnav = document.getElementById('topnav');
if (mobileBtn && topnav) {
  mobileBtn.addEventListener('click', () => {
    const open = topnav.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  topnav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      topnav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ─── Command Palette (⌘K / Ctrl+K) ──────────────────────────────────────────
const paletteBackdrop = document.getElementById('palette-backdrop');
const paletteInput = document.getElementById('palette-input');
const paletteList = document.getElementById('palette-list');

const PALETTE_ACTIONS = [
  { label: 'Print Candidate Spec Tape', sub: 'THERMAL', run: () => feedReceipt('candidate', true) },
  { label: 'Print Sample BillSetu POS Receipt', sub: 'ESC/POS', run: () => feedReceipt('pos', true) },
  { label: 'Launch BillSetu Live Demo', sub: 'EXTERNAL', run: () => window.open(DEMO_URL, '_blank', 'noopener,noreferrer') },
  { label: 'Open Printable PDF Resume', sub: 'RESUME', run: () => { window.location.href = './resume.html'; } },
  { label: `Copy Email (${EMAIL})`, sub: 'CLIPBOARD', run: () => void copyEmail() },
  { label: 'Open GitHub Profile', sub: 'GITHUB', run: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer') },
  { label: 'Open LinkedIn Profile', sub: 'LINKEDIN', run: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer') },
  ...PROJECTS.map((p, idx) => ({
    label: `Inspect Blueprint: ${p.title}`,
    sub: p.year,
    run: () => {
      selectProject(idx);
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    },
  })),
];

function openPalette() {
  if (!paletteBackdrop || !paletteInput) return;
  paletteBackdrop.hidden = false;
  paletteInput.value = '';
  renderPalette('');
  paletteInput.focus();
}

function closePalette() {
  if (!paletteBackdrop) return;
  paletteBackdrop.hidden = true;
}

function renderPalette(q) {
  if (!paletteList) return;
  const query = q.trim().toLowerCase();
  const filtered = PALETTE_ACTIONS.filter(
    (a) => !query || a.label.toLowerCase().includes(query) || a.sub.toLowerCase().includes(query)
  );
  paletteList.innerHTML = '';
  filtered.forEach((action) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'palette-item';
    btn.innerHTML = `<span>${escapeHtml(action.label)}</span><span class="p-sub">${escapeHtml(action.sub)}</span>`;
    btn.addEventListener('click', () => {
      closePalette();
      action.run();
    });
    paletteList.append(btn);
  });
}

document.getElementById('cmd-trigger')?.addEventListener('click', openPalette);
paletteInput?.addEventListener('input', (e) => renderPalette(e.target.value));
paletteBackdrop?.addEventListener('click', (e) => {
  if (e.target === paletteBackdrop) closePalette();
});

// Global shortcuts (Cmd/Ctrl+K, Escape, 1–9 blueprints when not typing)
window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (paletteBackdrop?.hidden) openPalette();
    else closePalette();
    return;
  }
  if (e.key === 'Escape' && paletteBackdrop && !paletteBackdrop.hidden) {
    closePalette();
    return;
  }
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;

  if (/^[1-9]$/.test(e.key)) {
    const idx = Number(e.key) - 1;
    if (idx < PROJECTS.length) selectProject(idx);
  } else if (e.key === 'ArrowDown' && document.activeElement?.closest('#work')) {
    e.preventDefault();
    selectProject(activeIdx + 1);
  } else if (e.key === 'ArrowUp' && document.activeElement?.closest('#work')) {
    e.preventDefault();
    selectProject(activeIdx - 1);
  }
});
