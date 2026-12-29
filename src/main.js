const FEATURED_PROJECTS = [
  {
    title: 'College Media Photo Finder',
    domain: 'Face AI & Vector Search',
    year: '2026',
    description:
      'Campus-wide photo discovery platform indexing Google Drive galleries with facial recognition embeddings and Supabase pgvector at ₹0 operating cost.',
    tags: ['Python', 'Face AI', 'Supabase', 'pgvector'],
    live: 'https://sanyam2509-tech.github.io/Face_Recongnition/',
    repo: 'https://github.com/sanyam2509-tech/Face_Recongnition',
  },
  {
    title: 'AA Response Cleaner',
    domain: 'Fintech Data Infrastructure',
    year: '2025',
    description:
      'Node.js and Express normalizer converting messy Account Aggregator JSON payloads into clean, typed bank, card, demat, and holdings schemas.',
    tags: ['Node.js', 'Express', 'JSON Schemas', 'Gemini'],
    live: 'https://sanyam2509-tech.github.io/AA-Framework-/',
    repo: 'https://github.com/sanyam2509-tech/AA-Framework-',
  },
  {
    title: 'FinSight Autonomy',
    domain: 'Multi-Agent AI',
    year: '2026',
    description:
      'Autonomous investment analyst orchestrating LangGraph agents and Gemini over live market events to produce decision-ready financial briefs.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'Gemini API'],
    live: null,
    repo: 'https://github.com/sanyam2509-tech/finsight-autonomy',
  },
  {
    title: 'EventOS AI',
    domain: 'AI Productivity',
    year: '2026',
    description:
      'AI event operations workspace that turns raw event briefs into structured timelines, execution checklists, and launch copy automatically.',
    tags: ['Next.js 16', 'React 19', 'Gemini API', 'Tailwind'],
    live: 'https://forge-force-ten.vercel.app',
    repo: 'https://github.com/sanyam2509-tech/Event-OS-AI',
  },
  {
    title: 'HealthVault AI',
    domain: 'Health AI',
    year: '2025',
    description:
      'Lab-report ingestion app with structured test extraction, plain-language explanations for abnormal values, and doctor-shareable summaries.',
    tags: ['React', 'Firebase', 'Extraction', 'Health AI'],
    live: 'https://healthvault-ai-65304.web.app/',
    repo: 'https://github.com/sanyam2509-tech/HealthAi',
  },
  {
    title: 'PSP Mentorship Dashboard',
    domain: 'Academic Analytics',
    year: '2026',
    description:
      'Internal dashboard built alongside TA work to track mentee progress, flag at-risk learners early, and monitor subject-level KPIs.',
    tags: ['React', 'JavaScript', 'Analytics', 'TA Tooling'],
    live: 'https://sanyam2509-tech.github.io/psp-dashboard/',
    repo: 'https://github.com/sanyam2509-tech/psp-dashboard',
  },
];

const OTHER_BUILDS = [
  {
    title: 'Aurum AI',
    note: 'AI Finance Assistant · 2026',
    live: 'https://aurum-ai-lime.vercel.app',
    repo: 'https://github.com/sanyam2509-tech/Aurum-Ai',
  },
  {
    title: 'Executive Coaching Portal',
    note: 'Client Web App · 2026',
    live: 'https://sarah-chen-coaching.vercel.app',
    repo: 'https://github.com/sanyam2509-tech/sarah-chen-coaching',
  },
];

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

const projectGrid = document.getElementById('project-grid');
if (projectGrid) {
  for (const project of FEATURED_PROJECTS) {
    const card = createEl('article', 'project-card');

    const topBlock = createEl('div');
    const headingRow = createEl('div', 'project-top');
    headingRow.append(
      createEl('h3', '', project.title),
      createEl('span', 'project-year', project.year)
    );
    topBlock.append(headingRow);
    topBlock.append(createEl('div', 'project-domain', project.domain));
    topBlock.append(createEl('p', 'project-desc', project.description));

    const tags = createEl('div', 'tag-list');
    for (const tag of project.tags) {
      tags.append(createEl('span', '', tag));
    }
    topBlock.append(tags);

    const links = createEl('div', 'project-links');
    if (project.live) {
      const liveLink = createEl('a', 'primary-text-link', 'Live Demo');
      liveLink.href = project.live;
      liveLink.target = '_blank';
      liveLink.rel = 'noreferrer';
      links.append(liveLink);
    }
    const repoLink = createEl('a', '', project.live ? 'GitHub' : 'GitHub Repo');
    repoLink.href = project.repo;
    repoLink.target = '_blank';
    repoLink.rel = 'noreferrer';
    links.append(repoLink);

    card.append(topBlock, links);
    projectGrid.append(card);
  }
}

const otherList = document.getElementById('other-list');
if (otherList) {
  for (const item of OTHER_BUILDS) {
    const li = createEl('li');
    const left = createEl('div');
    left.append(
      createEl('span', 'other-title', item.title),
      createEl('span', 'other-note', item.note)
    );

    const links = createEl('div', 'project-links');
    if (item.live) {
      const liveLink = createEl('a', 'primary-text-link', 'Live');
      liveLink.href = item.live;
      liveLink.target = '_blank';
      liveLink.rel = 'noreferrer';
      links.append(liveLink);
    }
    const repoLink = createEl('a', '', 'GitHub');
    repoLink.href = item.repo;
    repoLink.target = '_blank';
    repoLink.rel = 'noreferrer';
    links.append(repoLink);

    li.append(left, links);
    otherList.append(li);
  }
}

// Mobile nav toggle
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Copy email helper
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

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${value}`);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  });
});
