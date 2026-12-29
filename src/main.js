// ─── Constants & Project Blueprint Data ────────────────────────────────────
const EMAIL = 'sanyamsingla20@gmail.com';
const DEMO_URL = 'https://billsetu-demo.vercel.app';
const GITHUB_URL = 'https://github.com/sanyam2509-tech';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sanyam-singla-391a84290/';

const RAW_TSPL_SAMPLE = `SIZE 102 mm, 25 mm
GAP 2 mm, 0 mm
DIRECTION 1
CLS
TEXT 16,12,"2",0,1,1,"SANYAM SINGLA"
TEXT 16,38,"1",0,1,1,"BILLSETU POS v1.5.6"
BARCODE 16,62,"128",52,1,0,2,2,"8901001001012"
TEXT 16,138,"2",0,1,1,"5 FLOORS · LIVE"
TEXT 432,12,"2",0,1,1,"CANDIDATE SPEC"
TEXT 432,38,"1",0,1,1,"SCALER + BITS '29"
BARCODE 432,62,"128",52,1,0,2,2,"SANYAM-2027"
TEXT 432,138,"2",0,1,1,"OPEN 2027 INTERN"
PRINT 1,1`;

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
    hasWifiSim: true,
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
    artifact: {
      title: 'src/shared/billBarcode.ts (sanitized excerpt)',
      lang: 'TypeScript',
      code: `const MOBILE_BARCODE_RE = /^M(\\d{10})$/;
const FY_INVOICE_RE = /^\\d{4}-\\d{2}\\/[A-Z0-9]{1,8}-\\d{4,}$/;

// Pulls ALL unpaid bills across all 5 floors from one slip scan
export function parseBillPaymentBarcode(raw: string) {
  const cleaned = raw.trim().toUpperCase();
  const mobile = MOBILE_BARCODE_RE.exec(cleaned);
  if (mobile) return { type: 'mobile', mobile: mobile[1] };
  if (FY_INVOICE_RE.test(cleaned)) return { type: 'invoice', id: cleaned };
  return null;
}`,
    },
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
      { label: 'Google Drive', sub: '360+ Personal Photos', accent: false },
      { label: 'Face Encoder', sub: 'Python Embeddings', accent: true },
      { label: 'pgvector DB', sub: 'Supabase Free Tier', accent: false },
      { label: 'Instant Match', sub: '₹0 Infra Cost', accent: false },
    ],
    artifact: {
      title: 'sql/match_faces.sql (cosine similarity lookup)',
      lang: 'SQL · pgvector',
      code: `SELECT
  photo_id,
  drive_file_url,
  1 - (embedding <=> $1::vector) AS similarity
FROM face_embeddings
WHERE 1 - (embedding <=> $1::vector) > 0.62
ORDER BY embedding <=> $1::vector
LIMIT 12;  -- Runs entirely on Supabase free tier (₹0/mo)`,
    },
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
    artifact: {
      title: 'before → after payload normalization',
      lang: 'JSON Diff',
      code: `// BEFORE (raw deeply nested FIP response)
{ "FI": [{ "fipID": "HDFC", "data": [{ "maskedAccNumber": "XX4912",
  "decryptedFI": { "Summary": { "currentBalance": "42150.00" } } }] }] }

// AFTER (unified typed schema)
{ "institution": "HDFC", "type": "bank",
  "account_mask": "4912", "balance_inr": 42150.00,
  "normalized_at": "IST" }`,
    },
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
    artifact: {
      title: 'graph/analyst_flow.py (conceptual node flow)',
      lang: 'Python · LangGraph',
      code: `graph = StateGraph(MarketState)
graph.add_node("ingest_news", fetch_market_events)
graph.add_node("verify_signals", cross_check_fundamentals)
graph.add_node("synthesize", draft_investment_brief)
graph.add_edge("ingest_news", "verify_signals")
graph.add_edge("verify_signals", "synthesize")`,
    },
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
    artifact: {
      title: 'schema/eventWorkspace.ts',
      lang: 'TypeScript',
      code: `type EventWorkspace = {
  title: string;
  timeline: Array<{ phase: string; owner: string; due: string }>;
  checklist: Array<{ task: string; done: boolean }>;
  socialKit: { linkedin: string; instagram: string };
};`,
    },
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
    artifact: {
      title: 'extraction/markerFlag.ts',
      lang: 'TypeScript',
      code: `export function classifyMarker(value: number, low: number, high: number) {
  if (value < low) return { status: 'low', delta: +(low - value).toFixed(2) };
  if (value > high) return { status: 'high', delta: +(value - high).toFixed(2) };
  return { status: 'normal', delta: 0 };
}`,
    },
  },
  {
    id: 'psp',
    key: '7',
    title: 'PSP Mentorship Dashboard',
    type: 'TA Tooling & Analytics',
    year: '2026',
    status: '38 Students Mentored',
    subtitle: 'Built Alongside Teaching Assistant Role',
    constraint:
      'Tracking 38 mentees across spreadsheets made spotting attendance dips and subject-level struggles slow.',
    solution:
      'React analytics dashboard highlighting at-risk banners, subject performance breakdowns, and leaderboard progress in one view.',
    tags: ['React', 'JavaScript', 'Analytics', 'Mentorship'],
    links: [
      { label: 'Live Demo', href: 'https://sanyam2509-tech.github.io/psp-dashboard/', primary: true },
      { label: 'GitHub', href: 'https://github.com/sanyam2509-tech/psp-dashboard' },
    ],
    diagram: [
      { label: 'Mentee Logs', sub: '38 Students Tracked', accent: false },
      { label: 'KPI Engine', sub: 'Risk Detection', accent: true },
      { label: 'TA View', sub: 'Alerts + Rankings', accent: false },
    ],
    artifact: {
      title: 'metrics/atRisk.js',
      lang: 'JavaScript',
      code: `export const isAtRisk = (student) =>
  student.attendancePct < 75 || student.recentScoreDrop >= 15;`,
    },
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
    artifact: {
      title: 'planner/allocation.js',
      lang: 'JavaScript',
      code: `// Context-aware split adjusted by emergency fund status
export function suggestSplit(income, hasEmergencyFund) {
  return hasEmergencyFund
    ? { essentials: income * 0.5, invest: income * 0.3, flex: income * 0.2 }
    : { essentials: income * 0.5, reserve: income * 0.35, flex: income * 0.15 };
}`,
    },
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
    artifact: {
      title: 'deploy/vercel.json',
      lang: 'JSON',
      code: `{ "framework": "vite", "outputDirectory": "dist", "cleanUrls": true }`,
    },
  },
];

// ─── Web Audio Opt-In SFX ────────────────────────────────────────────────────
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

function playBeep(freq = 880, dur = 0.04, gainVal = 0.035) {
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
  [0, 65, 130, 195].forEach((delay, idx) => {
    window.setTimeout(() => playBeep(idx % 2 === 0 ? 1120 : 920, 0.028, 0.02), delay);
  });
}

const sfxToggle = document.getElementById('sfx-toggle');
const sfxLabel = document.getElementById('sfx-label');
const sfxIcon = document.getElementById('sfx-icon');
sfxToggle?.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  sfxToggle.setAttribute('aria-pressed', String(sfxEnabled));
  if (sfxLabel) sfxLabel.textContent = sfxEnabled ? 'SFX On' : 'Muted';
  if (sfxIcon) {
    sfxIcon.innerHTML = sfxEnabled
      ? '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>'
      : '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M17 9l-4 6M13 9l4 6"/>';
  }
  if (sfxEnabled) playBeep(980, 0.055, 0.035);
});

// ─── Toast & Clipboard ──────────────────────────────────────────────────────
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2400);
}

async function copyEmail() {
  playBeep(1240, 0.035, 0.028);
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

// ─── Live IST Clock & Scroll Telemetry Rail ─────────────────────────────────
const telClock = document.getElementById('tel-clock');
const telSection = document.getElementById('tel-section');
const progressFill = document.getElementById('progress-fill');

function updateClock() {
  if (!telClock) return;
  try {
    const t = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    telClock.textContent = `IST ${t}`;
  } catch {
    telClock.textContent = 'IST LIVE';
  }
}
updateClock();
window.setInterval(updateClock, 30_000);

const sections = Array.from(document.querySelectorAll('section[data-section]'));
function updateScrollTelemetry() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
  if (progressFill) progressFill.style.width = `${pct.toFixed(1)}%`;

  if (telSection) {
    let active = 'WORKBENCH';
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 160) {
        active = s.getAttribute('data-section') || active;
      }
    }
    telSection.textContent = `VIEW // ${active}`;
  }
}
window.addEventListener('scroll', updateScrollTelemetry, { passive: true });
updateScrollTelemetry();

// ─── One-Click Workbench / TL;DR Mode ───────────────────────────────────────
const btnWorkbench = document.getElementById('view-workbench');
const btnTldr = document.getElementById('view-tldr');
const mainEl = document.getElementById('workbench-main');
const tldrEl = document.getElementById('tldr-view');

function setViewMode(mode) {
  const showTldr = mode === 'tldr';
  const apply = () => {
    if (mainEl) mainEl.hidden = showTldr;
    if (tldrEl) tldrEl.hidden = !showTldr;
    btnWorkbench?.classList.toggle('active', !showTldr);
    btnWorkbench?.setAttribute('aria-pressed', String(!showTldr));
    btnTldr?.classList.toggle('active', showTldr);
    btnTldr?.setAttribute('aria-pressed', String(showTldr));
    if (telSection) telSection.textContent = showTldr ? 'VIEW // TL;DR BRIEF' : 'VIEW // WORKBENCH';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  if (document.startViewTransition && !reducedMotion) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

btnWorkbench?.addEventListener('click', () => setViewMode('workbench'));
btnTldr?.addEventListener('click', () => setViewMode('tldr'));
document.getElementById('exit-tldr')?.addEventListener('click', () => setViewMode('workbench'));

// ─── Pointer-Reactive Drafting Grid Canvas ──────────────────────────────────
const bgCanvas = document.getElementById('bg-grid');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (bgCanvas && bgCanvas.getContext) {
  const ctx = bgCanvas.getContext('2d');
  let w = 0;
  let h = 0;
  let pointerX = -9999;
  let pointerY = -9999;
  let rafId = null;

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = Math.floor(w * dpr);
    bgCanvas.height = Math.floor(h * dpr);
    bgCanvas.style.width = `${w}px`;
    bgCanvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const step = 36;
    const radius = 195;
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        const dist = Math.hypot(x - pointerX, y - pointerY);
        if (dist < radius && !reducedMotion) {
          const s = 1 - dist / radius;
          ctx.fillStyle = `rgba(45, 212, 191, ${0.14 + s * 0.42})`;
          const r = 1 + s * 1.3;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.13)';
          ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
        }
      }
    }
    rafId = null;
  };

  const scheduleDraw = () => {
    if (rafId == null && !document.hidden) rafId = window.requestAnimationFrame(draw);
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

// ─── Thermal Receipt Printer (Spec / Bill / Raw TSPL + Real QR + Tear!) ─────
function escapeHtml(raw) {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildBarcodeSvg(code) {
  const widths = [2, 1, 3, 1, 2, 1, 1, 2, 3, 2, 1, 1, 2, 3, 1, 2];
  let x = 4;
  let bars = '';
  const seed = code.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 0);
  for (let i = 0; i < 42; i += 1) {
    const bw = widths[(i + seed) % widths.length];
    if (i % 2 === 0) bars += `<rect x="${x}" y="0" width="${bw}" height="40" fill="#14161a"/>`;
    x += bw + 1.5;
  }
  return `<svg viewBox="0 0 ${Math.ceil(x + 4)} 40" aria-hidden="true">${bars}</svg>`;
}

const receiptPaper = document.getElementById('receipt-paper');
const receiptInner = document.getElementById('receipt-inner');
const printerLed = document.getElementById('printer-led');
let currentReceiptMode = 'candidate';
let printCount = 1;

function renderReceiptContent(mode) {
  if (!receiptInner) return;
  const slipNo = `SS-${String(printCount).padStart(4, '0')}`;

  if (mode === 'tspl') {
    receiptInner.innerHTML = `
      <div class="rcpt-head">
        <div class="rcpt-title">RAW TSPL PAYLOAD</div>
        <div class="rcpt-sub">2-up 50×25mm · Zero OS dialog</div>
      </div>
      <pre class="rcpt-tspl-pre">${escapeHtml(RAW_TSPL_SAMPLE)}</pre>
      <div class="rcpt-stamp">SENT DIRECTLY TO SPOOLER</div>
    `;
    return;
  }

  if (mode === 'pos') {
    receiptInner.innerHTML = `
      <div class="rcpt-head">
        <div class="rcpt-title">KAVERI MEGA MART</div>
        <div class="rcpt-sub">BillSetu v1.5.6 · Sample ESC/POS Slip</div>
        <div class="rcpt-sub">F1 · #2026-27/APP-0104</div>
      </div>
      <div class="rcpt-row"><span>Cotton Kurta (L) ×1</span><strong>₹1,199</strong></div>
      <div class="rcpt-row"><span>Silk Blend Saree ×1</span><strong>₹2,650</strong></div>
      <div class="rcpt-sep"></div>
      <div class="rcpt-row"><span>Customer Savings</span><strong>-₹949</strong></div>
      <div class="rcpt-row"><span>GRAND TOTAL</span><strong>₹3,849</strong></div>
      <div class="rcpt-sep"></div>
      <div class="rcpt-row"><span>SYNC</span><strong>SQLITE &rarr; OUTBOX</strong></div>
      <div class="rcpt-row"><span>EXIT</span><strong>MAIN COUNTER</strong></div>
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
    </div>
    <div class="rcpt-row"><span>COLLEGE</span><strong>SCALER + BITS '29</strong></div>
    <div class="rcpt-row"><span>BILLSETU</span><strong>5 FLOORS · LIVE</strong></div>
    <div class="rcpt-row"><span>ARC VP</span><strong>300–350 STUDENTS</strong></div>
    <div class="rcpt-row"><span>TA ROLE</span><strong>38 MENTORED</strong></div>
    <div class="rcpt-row"><span>AWARD</span><strong>ROBO RACE #1 ('26)</strong></div>
    <div class="rcpt-row"><span>PHOTO AI</span><strong>360+ · ₹0 COST</strong></div>
    <div class="rcpt-qr-row">
      <img src="./assets/resume-qr.svg" alt="QR code to Sanyam Singla 1-page resume PDF" />
      <div class="rcpt-qr-copy">
        <strong>Scan for PDF Resume</strong>
        Real QR code → opens 1-page Jake's Resume on your phone.
      </div>
    </div>
    <div class="rcpt-stamp">OPEN: 2027 INTERN / FREELANCE</div>
  `;
}

function feedReceipt(mode = currentReceiptMode, animate = true, tearFirst = false) {
  currentReceiptMode = mode;
  document.querySelectorAll('[data-receipt-mode]').forEach((btn) => {
    const active = btn.getAttribute('data-receipt-mode') === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const doFeed = () => {
    printCount += 1;
    renderReceiptContent(mode);
    if (animate && receiptPaper && !reducedMotion) {
      receiptPaper.classList.remove('tearing', 'feeding');
      void receiptPaper.offsetWidth;
      receiptPaper.classList.add('feeding');
      receiptPaper.addEventListener('animationend', () => receiptPaper.classList.remove('feeding'), { once: true });
      if (printerLed) {
        printerLed.classList.add('busy');
        window.setTimeout(() => printerLed.classList.remove('busy'), 580);
      }
      playPrinterFeedSfx();
    }
  };

  if (tearFirst && receiptPaper && !reducedMotion) {
    playBeep(620, 0.04, 0.025);
    receiptPaper.classList.remove('feeding');
    receiptPaper.classList.add('tearing');
    window.setTimeout(doFeed, 320);
  } else {
    doFeed();
  }
}

document.querySelectorAll('[data-receipt-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.getAttribute('data-receipt-mode') || 'candidate';
    feedReceipt(mode, true, mode !== currentReceiptMode);
  });
});

document.getElementById('reprint-btn')?.addEventListener('click', () => {
  feedReceipt(currentReceiptMode, true, true);
});

feedReceipt('candidate', false, false);

// ─── BillSetu Live Wi-Fi Outage Simulator State ─────────────────────────────
let wifiOnline = true;
let outboxQueue = 0;
let syncedBills = 42;
let flushTimer = null;
const termNetBadge = document.getElementById('term-net-badge');

function syncNetIndicators() {
  if (termNetBadge) {
    termNetBadge.textContent = wifiOnline ? 'NET: ONLINE' : `NET: OFFLINE (${outboxQueue} queued)`;
    termNetBadge.classList.toggle('offline', !wifiOnline);
  }
  const wifiBtn = document.getElementById('wifi-toggle-btn');
  const outboxEl = document.getElementById('sim-outbox-count');
  const syncedEl = document.getElementById('sim-synced-count');
  const cloudLine = document.getElementById('sim-cloud-line');
  if (wifiBtn) {
    wifiBtn.textContent = wifiOnline ? 'Wi-Fi: ON (Pull Plug)' : 'Wi-Fi: CUT (Reconnect)';
    wifiBtn.classList.toggle('cut', !wifiOnline);
  }
  if (outboxEl) outboxEl.textContent = String(outboxQueue);
  if (syncedEl) syncedEl.textContent = String(syncedBills);
  if (cloudLine) {
    cloudLine.setAttribute('class', wifiOnline ? 'flow-active' : 'flow-paused');
  }
}

function toggleWifi(forceState) {
  wifiOnline = typeof forceState === 'boolean' ? forceState : !wifiOnline;
  window.clearInterval(flushTimer);

  if (!wifiOnline) {
    playBeep(360, 0.09, 0.04);
    showToast('Wi-Fi cut — billing continues locally in SQLite!');
    termPrint('WARN: Cloud link lost. Commits buffered into local SQLite outbox.', 'term-amber');
  } else if (outboxQueue > 0) {
    playBeep(1040, 0.05, 0.03);
    showToast(`Reconnected — flushing ${outboxQueue} queued bill(s) to Supabase!`);
    termPrint(`INFO: Wi-Fi restored. Flushing ${outboxQueue} idempotent outbox event(s)...`, 'term-amber');
    flushTimer = window.setInterval(() => {
      if (outboxQueue <= 0) {
        window.clearInterval(flushTimer);
        termPrint('OK: Outbox drained. Zero bills lost.', 'term-cmd');
        return;
      }
      outboxQueue -= 1;
      syncedBills += 1;
      playBeep(1240, 0.025, 0.02);
      syncNetIndicators();
    }, 340);
  } else {
    playBeep(1040, 0.04, 0.025);
    showToast('Wi-Fi restored — cloud sync live.');
  }
  syncNetIndicators();
}

function ringSimulatedBill() {
  if (wifiOnline) {
    syncedBills += 1;
    playBeep(1160, 0.03, 0.02);
    termPrint(`BILL: Committed to SQLite -> synced live (#${syncedBills}).`, 'term-muted');
  } else {
    outboxQueue += 1;
    playBeep(740, 0.035, 0.025);
    termPrint(`BILL: Committed offline to SQLite! Outbox queue = ${outboxQueue}.`, 'term-amber');
  }
  syncNetIndicators();
}

// ─── Blueprint Inspector (Live Diagram + Code Artifact + View Transitions) ──
const rail = document.getElementById('inspector-rail');
const stage = document.getElementById('inspector-stage');
let activeIdx = 0;
let activeStageTab = 'blueprint';

function buildArchitectureSvg(nodes, hasWifiSim) {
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
      const isCloudGap = hasWifiSim && i === 1;
      const lineId = isCloudGap ? ' id="sim-cloud-line"' : '';
      const cls = isCloudGap && !wifiOnline ? 'flow-paused' : 'flow-active';
      markup += `<line${lineId} x1="${x1}" y1="56" x2="${x2}" y2="56" stroke="#2dd4bf" stroke-width="2" class="${cls}" marker-end="url(#bp-arrow)"/>`;
    }
  });

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Architecture diagram">${markup}</svg>`;
}

function renderStage() {
  if (!stage) return;
  const p = PROJECTS[activeIdx];
  const actionsHtml = p.links
    .map(
      (l) =>
        `<a class="btn ${l.primary ? 'btn-mint' : 'btn-wire'}" style="height:34px;padding:0 12px;font-size:13px;" href="${escapeHtml(l.href)}" target="_blank" rel="noreferrer">${escapeHtml(l.label)}</a>`
    )
    .join('');

  const tagsHtml = p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('');
  const posterHtml = p.poster && activeStageTab === 'blueprint'
    ? `<div class="stage-poster"><img src="${escapeHtml(p.poster)}" alt="${escapeHtml(p.title)} interface preview" /></div>`
    : '';

  const wifiSimHtml = p.hasWifiSim && activeStageTab === 'blueprint'
    ? `
      <div class="sim-strip">
        <div class="sim-left">
          <button type="button" class="wifi-btn ${wifiOnline ? '' : 'cut'}" id="wifi-toggle-btn">
            ${wifiOnline ? 'Wi-Fi: ON (Pull Plug)' : 'Wi-Fi: CUT (Reconnect)'}
          </button>
          <button type="button" class="ring-btn" id="ring-bill-btn">+ Ring Bill</button>
        </div>
        <div class="sim-counters">
          <span>Outbox: <strong id="sim-outbox-count" class="warn">${outboxQueue}</strong></span>
          <span>Synced: <strong id="sim-synced-count" class="ok">${syncedBills}</strong></span>
        </div>
      </div>`
    : '';

  const bodyHtml = activeStageTab === 'artifact'
    ? `
      <div class="artifact-box">
        <div class="artifact-head">
          <span>${escapeHtml(p.artifact.title)}</span>
          <span class="lang">${escapeHtml(p.artifact.lang)}</span>
        </div>
        <pre class="artifact-pre"><code>${escapeHtml(p.artifact.code)}</code></pre>
      </div>`
    : `
      <div class="stage-diagram">
        ${wifiSimHtml}
        ${buildArchitectureSvg(p.diagram, Boolean(p.hasWifiSim))}
        ${posterHtml}
      </div>`;

  stage.innerHTML = `
    <div class="stage-top">
      <div>
        <h3 class="stage-title">${escapeHtml(p.title)}</h3>
        <div class="stage-sub">${escapeHtml(p.year)} · ${escapeHtml(p.status)} · ${escapeHtml(p.subtitle)}</div>
      </div>
      <div class="stage-controls">
        <div class="stage-tabs" role="tablist" aria-label="Stage view">
          <button type="button" class="stage-tab ${activeStageTab === 'blueprint' ? 'active' : ''}" data-stage-tab="blueprint">Blueprint</button>
          <button type="button" class="stage-tab ${activeStageTab === 'artifact' ? 'active' : ''}" data-stage-tab="artifact">Code Artifact</button>
        </div>
        ${actionsHtml}
      </div>
    </div>
    ${bodyHtml}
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

  stage.querySelectorAll('[data-stage-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStageTab = btn.getAttribute('data-stage-tab') || 'blueprint';
      renderStage();
    });
  });
  document.getElementById('wifi-toggle-btn')?.addEventListener('click', () => toggleWifi());
  document.getElementById('ring-bill-btn')?.addEventListener('click', ringSimulatedBill);
}

function selectProject(index) {
  activeIdx = (index + PROJECTS.length) % PROJECTS.length;
  activeStageTab = 'blueprint';
  const apply = () => {
    rail?.querySelectorAll('.rail-item').forEach((btn, idx) => {
      const active = idx === activeIdx;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderStage();
  };
  if (document.startViewTransition && !reducedMotion) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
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
      playBeep(760, 0.025, 0.018);
      selectProject(idx);
    });
    rail.append(btn);
  });
  activeIdx = 0;
  rail.querySelector('.rail-item')?.classList.add('active');
  rail.querySelector('.rail-item')?.setAttribute('aria-selected', 'true');
  renderStage();
}

// ─── Interactive Terminal Shell ─────────────────────────────────────────────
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
  playBeep(640, 0.02, 0.018);

  if (cmd === 'clear') {
    if (termOut) termOut.innerHTML = '';
    return;
  }
  if (cmd === 'help') {
    termPrint('Commands:', 'term-muted');
    termPrint('  wifi cut      -> simulate Wi-Fi drop on BillSetu outbox');
    termPrint('  wifi on       -> restore Wi-Fi & burst-flush queued bills');
    termPrint('  ring          -> ring a bill into SQLite (online or offline!)');
    termPrint('  scan          -> print sample BillSetu receipt');
    termPrint('  tspl          -> show raw 2-up thermal label bytes');
    termPrint('  tape          -> print Candidate Spec Tape + QR');
    termPrint('  cat billsetu  -> inspect BillSetu blueprint');
    termPrint('  ls / whoami / tldr / demo / resume / email / clear');
    return;
  }
  if (cmd === 'wifi cut' || cmd === 'offline') {
    toggleWifi(false);
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (cmd === 'wifi on' || cmd === 'online') {
    toggleWifi(true);
    return;
  }
  if (cmd === 'ring') {
    ringSimulatedBill();
    return;
  }
  if (cmd === 'tldr') {
    setViewMode('tldr');
    return;
  }
  if (cmd === 'whoami') {
    termPrint('Sanyam Singla — 2nd-Year CS @ Scaler School of Tech & BITS Pilani (2029)');
    termPrint('Roles: Vice President, ARC (300–350 aspirants) · TA (38 students mentored)');
    termPrint("Award: 1st Place, Robo Race — Ascent'26", 'term-amber');
    termPrint('Open for 2027 paid internships & freelance builds.');
    return;
  }
  if (cmd === 'ls' || cmd === 'projects') {
    PROJECTS.forEach((p) => termPrint(`  [${p.key}] ${p.title.padEnd(28, ' ')} ${p.year}  (${p.type})`));
    return;
  }
  if (cmd.startsWith('cat ')) {
    const target = cmd.slice(4).trim();
    const idx = PROJECTS.findIndex((p) => p.id.includes(target) || p.title.toLowerCase().includes(target));
    if (idx >= 0) {
      selectProject(idx);
      termPrint(`${PROJECTS[idx].title} (${PROJECTS[idx].status})`, 'term-amber');
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      termPrint(`No module matching "${target}". Try "ls".`, 'term-muted');
    }
    return;
  }
  if (cmd === 'scan') {
    termPrint('Printing ESC/POS receipt on SS-2029...', 'term-amber');
    feedReceipt('pos', true, true);
    return;
  }
  if (cmd === 'tspl') {
    termPrint('Loading raw TSPL 2-up barcode commands...', 'term-amber');
    feedReceipt('tspl', true, true);
    return;
  }
  if (cmd === 'tape' || cmd === 'print') {
    termPrint('Feeding Candidate Spec Tape + QR code...', 'term-amber');
    feedReceipt('candidate', true, true);
    return;
  }
  if (cmd === 'demo') {
    window.open(DEMO_URL, '_blank', 'noopener,noreferrer');
    return;
  }
  if (cmd === 'resume') {
    window.location.href = './resume.html';
    return;
  }
  if (cmd === 'email' || cmd === 'contact') {
    void copyEmail();
    termPrint(`Copied ${EMAIL}.`, 'term-amber');
    return;
  }
  termPrint(`Unknown command: "${cmd}". Type "help".`, 'term-muted');
}

termPrint('Booted sanyam.sys v3.0 — try "wifi cut", "tspl", or "scan".', 'term-muted');
termPrint('Flagship: BillSetu v1.5.6 · live across 5 floors in 1 store.');
termPrint('Tip: press ⌘K / Ctrl+K anywhere, or click TL;DR for the 10s brief.', 'term-amber');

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
mobileBtn?.addEventListener('click', () => {
  const open = topnav?.classList.toggle('open');
  mobileBtn.setAttribute('aria-expanded', String(Boolean(open)));
});
topnav?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    topnav.classList.remove('open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
  });
});

// ─── Global Command Palette (⌘K / Ctrl+K) ──────────────────────────────────
const paletteBackdrop = document.getElementById('palette-backdrop');
const paletteInput = document.getElementById('palette-input');
const paletteList = document.getElementById('palette-list');

const PALETTE_ACTIONS = [
  { label: 'Switch to 10-Second TL;DR Brief', sub: 'EXECUTIVE', run: () => setViewMode('tldr') },
  { label: 'Toggle BillSetu Wi-Fi Plug (Offline Sim)', sub: 'DEMO', run: () => { setViewMode('workbench'); selectProject(0); toggleWifi(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); } },
  { label: 'Tear & Reprint Candidate Spec Tape', sub: 'THERMAL', run: () => feedReceipt('candidate', true, true) },
  { label: 'Inspect Raw TSPL Barcode Commands', sub: 'TSPL', run: () => feedReceipt('tspl', true, true) },
  { label: 'Launch BillSetu Live Demo', sub: 'VERCEL', run: () => window.open(DEMO_URL, '_blank', 'noopener,noreferrer') },
  { label: 'Open Printable PDF Resume', sub: 'RESUME', run: () => { window.location.href = './resume.html'; } },
  { label: `Copy Email (${EMAIL})`, sub: 'CLIPBOARD', run: () => void copyEmail() },
  { label: 'Open GitHub Profile', sub: 'GITHUB', run: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer') },
  { label: 'Open LinkedIn Profile', sub: 'LINKEDIN', run: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer') },
  ...PROJECTS.map((p, idx) => ({
    label: `Inspect Blueprint: ${p.title}`,
    sub: p.year,
    run: () => {
      setViewMode('workbench');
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
  if (paletteBackdrop) paletteBackdrop.hidden = true;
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
  if (/^[1-9]$/.test(e.key) && Number(e.key) <= PROJECTS.length) {
    selectProject(Number(e.key) - 1);
  }
});
