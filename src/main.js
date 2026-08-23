import * as THREE from 'three';
import { OrbitControls } from './vendor/three/OrbitControls.js';

const portfolio = {
  stack: ['React', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'Firebase', 'Supabase', 'Gemini API', 'Three.js', 'Tailwind'],
  projects: [
    {
      title: 'EventOS AI',
      type: 'AI Productivity',
      year: '2026',
      featured: true,
      accent: '#a855f7',
      description:
        'An AI event planning OS that transforms raw event ideas into complete execution workspaces with timelines, checklists, and social kits.',
      tags: ['Next.js 16', 'React 19', 'Gemini API', 'Tailwind'],
      repo: 'https://github.com/sanyam2509-tech/Event-OS-AI',
      live: 'https://forge-force-ten.vercel.app',
    },
    {
      title: 'College Media Photo Finder',
      type: 'Face AI & Vector Search',
      year: '2026',
      featured: true,
      accent: '#00f2fe',
      description:
        'A college-wide photo discovery platform using facial recognition embeddings, Google Drive indexing, and Supabase pgvector for ₹0 operating cost.',
      tags: ['Python', 'Face AI', 'Supabase', 'pgvector'],
      repo: 'https://github.com/sanyam2509-tech/Face_Recongnition',
      live: 'https://sanyam2509-tech.github.io/Face_Recongnition/',
    },
    {
      title: 'PSP Mentorship Dashboard',
      type: 'Academic Analytics',
      year: '2026',
      accent: '#6366f1',
      description:
        'A peer mentorship & teaching assistant performance dashboard for tracking mentee progress, at-risk student banners, subject KPIs, and leaderboard metrics.',
      tags: ['React', 'JavaScript', 'Analytics', 'Mentorship'],
      repo: 'https://github.com/sanyam2509-tech/psp-dashboard',
      live: 'https://sanyam2509-tech.github.io/psp-dashboard/',
    },
    {
      title: 'FinSight Autonomy',
      type: 'Autonomous AI',
      year: '2026',
      featured: true,
      accent: '#3b82f6',
      description:
        'Multi-agent autonomous AI investment analyst using LangGraph & Gemini to react to market events and ship decision-ready financial reports.',
      tags: ['Python', 'FastAPI', 'LangGraph', 'Gemini'],
      repo: 'https://github.com/sanyam2509-tech/finsight-autonomy',
      live: 'https://github.com/sanyam2509-tech/finsight-autonomy',
      liveLabel: 'Repo View',
    },
    {
      title: 'Aurum AI',
      type: 'AI Finance',
      year: '2026',
      accent: '#32f6d1',
      description:
        'An AI finance assistant that personalizes budgets, goals, credit, investments, and chat-based money guidance from user context.',
      tags: ['Finance AI', 'Dashboard', 'Planning'],
      repo: 'https://github.com/sanyam2509-tech/Aurum-Ai.git',
      live: 'https://aurum-ai-lime.vercel.app',
    },
    {
      title: 'Executive Coaching Platform',
      type: 'Web App',
      year: '2026',
      accent: '#ec4899',
      description:
        'Premium web portal for executive coaching, featuring modern interactive landing sections, service offerings, and booking integration.',
      tags: ['React', 'JavaScript', 'UI/UX', 'Vercel'],
      repo: 'https://github.com/sanyam2509-tech/sarah-chen-coaching',
      live: 'https://sarah-chen-coaching.vercel.app',
    },
    {
      title: 'HealthVault AI',
      type: 'Health AI',
      year: '2025',
      featured: true,
      accent: '#ff4fd8',
      description:
        'A health AI app for lab-report uploads, structured test extraction, abnormal-value explanations, and doctor-shareable summaries.',
      tags: ['Health AI', 'Reports', 'Firebase'],
      repo: 'https://github.com/sanyam2509-tech/HealthAi.git',
      live: 'https://healthvault-ai-65304.web.app/',
    },
    {
      title: 'Personal Budget Tracker',
      type: 'Web App',
      year: '2025',
      accent: '#10b981',
      description:
        'An intuitive personal finance manager for tracking daily expenses, category-wise budgets, and visual spending trends.',
      tags: ['JavaScript', 'Financial Analytics', 'Vercel'],
      repo: 'https://github.com/sanyam2509-tech/budget-tracker',
      live: 'https://budget-tracker-zeta-eight.vercel.app',
    },
    {
      title: 'E-Commerce Storefront',
      type: 'Full-Stack',
      year: '2026',
      accent: '#f97316',
      description:
        'Interactive online shopping experience featuring product catalog browsing, cart management, and checkout flows.',
      tags: ['JavaScript', 'HTML/CSS', 'GitHub Pages'],
      repo: 'https://github.com/sanyam2509-tech/e-commerce',
      live: 'https://sanyam2509-tech.github.io/e-commerce/',
    },
    {
      title: 'AA Response Cleaner',
      type: 'Data Infra',
      year: '2025',
      accent: '#f5c84c',
      description:
        'A Node.js and Express normalizer that turns messy Account Aggregator JSON into clean bank, card, demat, and holdings schemas.',
      tags: ['Node', 'Express', 'Gemini'],
      repo: 'https://github.com/sanyam2509-tech/AA-Framework-',
      live: 'https://sanyam2509-tech.github.io/AA-Framework-/',
    },
  ],
};

const canvas = document.querySelector('#portfolio-scene');
const fallback = document.querySelector('#scene-fallback');
const nav = document.querySelector('#site-nav');
const menuButton = document.querySelector('#menu-button');
const projectTitle = document.querySelector('#project-title');
const projectDescription = document.querySelector('#project-description');
const projectType = document.querySelector('#project-type');
const projectYear = document.querySelector('#project-year');
const projectRepo = document.querySelector('#project-repo');
const projectLive = document.querySelector('#project-live');
const projectLiveLabel = document.querySelector('#project-live-label');
const tagRow = document.querySelector('#tag-row');
const projectSwitcher = document.querySelector('#project-switcher');
const skillGrid = document.querySelector('#skill-grid');
const qaMode = new URLSearchParams(window.location.search).has('qa');

let activeIndex = 0;
let firstFrameRendered = false;
window.__PORTFOLIO_READY = false;

portfolio.stack.forEach((skill) => {
  const chip = document.createElement('span');
  chip.textContent = skill;
  skillGrid.append(chip);
});

portfolio.projects.forEach((project, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'dot-button';
  button.style.setProperty('--dot', project.accent);
  button.setAttribute('aria-label', `Show ${project.title}`);
  button.addEventListener('click', () => setActiveProject(index));
  projectSwitcher.append(button);
});

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('nav-open');
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuButton.innerHTML = open
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('nav-open');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

function updateActiveNav() {
  const sections = ['mission', 'projects', 'skills', 'contact'];
  const current = sections
    .map((id) => {
      const section = document.getElementById(id);
      return { id, top: Math.abs(section.getBoundingClientRect().top - 120) };
    })
    .sort((a, b) => a.top - b.top)[0]?.id;

  nav.querySelectorAll('a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

document.addEventListener('scroll', updateActiveNav, { passive: true });

const scene = new THREE.Scene();
scene.background = new THREE.Color('#020305');
scene.fog = new THREE.Fog('#020305', 9, 17);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: qaMode,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
camera.position.set(0, 1.2, 8.2);

const controls = new OrbitControls(camera, canvas);
controls.enablePan = false;
controls.minDistance = 5.8;
controls.maxDistance = 10;
controls.minPolarAngle = Math.PI / 3.3;
controls.maxPolarAngle = Math.PI / 1.78;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.72;
controls.enableDamping = true;
controls.dampingFactor = 0.05;

const root = new THREE.Group();
root.position.y = 0.08;
scene.add(root);

scene.add(new THREE.AmbientLight('#d9fbff', 0.44));

const keyLight = new THREE.DirectionalLight('#ffffff', 2.2);
keyLight.position.set(5, 6, 4);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const cyanLight = new THREE.PointLight('#32f6d1', 7, 10);
cyanLight.position.set(-4, 2, -2);
scene.add(cyanLight);

const pinkLight = new THREE.PointLight('#ff4fd8', 5, 10);
pinkLight.position.set(4, -1, 3);
scene.add(pinkLight);

const starGeometry = new THREE.BufferGeometry();
const starCount = 1200;
const starPositions = new Float32Array(starCount * 3);
const starColors = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i += 1) {
  const radius = THREE.MathUtils.randFloat(14, 48);
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(THREE.MathUtils.randFloatSpread(2));
  const index = i * 3;
  starPositions[index] = radius * Math.sin(phi) * Math.cos(theta);
  starPositions[index + 1] = radius * Math.sin(phi) * Math.sin(theta);
  starPositions[index + 2] = radius * Math.cos(phi);
  const color = new THREE.Color().setHSL(THREE.MathUtils.randFloat(0.46, 0.9), 0.65, THREE.MathUtils.randFloat(0.65, 1));
  starColors[index] = color.r;
  starColors[index + 1] = color.g;
  starColors[index + 2] = color.b;
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
const stars = new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.82 })
);
scene.add(stars);

const core = new THREE.Group();
root.add(core);

const coreMaterial = new THREE.MeshPhysicalMaterial({
  color: '#a9f7ff',
  emissive: '#123640',
  emissiveIntensity: 0.45,
  roughness: 0.08,
  metalness: 0.2,
  transmission: 0.55,
  thickness: 0.86,
  clearcoat: 1,
  ior: 1.42,
});

const coreMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), coreMaterial);
coreMesh.castShadow = true;
coreMesh.receiveShadow = true;
core.add(coreMesh);

const ringMaterial = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.32 });
const accentRingMaterial = new THREE.MeshBasicMaterial({ color: portfolio.projects[0].accent, transparent: true, opacity: 0.78 });
[
  [0.98, 0.01, 0, 0, 0, accentRingMaterial],
  [1.18, 0.008, Math.PI / 2, 0, 0, ringMaterial],
  [1.38, 0.006, 0.72, 0.16, 0.18, ringMaterial],
].forEach(([radius, tube, x, y, z, material]) => {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 160), material);
  ring.rotation.set(x, y, z);
  core.add(ring);
});

const skillRing = new THREE.Group();
skillRing.rotation.set(Math.PI / 2.55, 0.08, 0.12);
root.add(skillRing);

const skillPoints = portfolio.stack.map((_, index) => {
  const angle = (index / portfolio.stack.length) * Math.PI * 2;
  return new THREE.Vector3(Math.cos(angle) * 1.75, Math.sin(angle) * 1.75, 0);
});

const lineGeometry = new THREE.BufferGeometry().setFromPoints([...skillPoints, skillPoints[0]]);
const lineMaterial = new THREE.LineBasicMaterial({ color: '#7ce8ff', transparent: true, opacity: 0.32 });
skillRing.add(new THREE.Line(lineGeometry, lineMaterial));

skillPoints.forEach((point, index) => {
  const node = new THREE.Group();
  node.position.copy(point);
  const dot = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 18, 18),
    new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#72f2ff', emissiveIntensity: 1.2 })
  );
  node.add(dot);

  const label = makeTextSprite(portfolio.stack[index], '#f8fbff', 'rgba(2, 3, 5, 0.48)');
  label.position.set(0, 0.22, 0);
  label.scale.set(0.68, 0.18, 1);
  node.add(label);
  skillRing.add(node);
});

const featuredProjects = portfolio.projects.filter((p) => p.featured);

const projectShards = featuredProjects.map((project, index) => {
  const group = new THREE.Group();
  const radius = 3.4;
  const total = featuredProjects.length;
  const angle = (index / total) * Math.PI * 2 + Math.PI / 4;
  const heightOffset = (index % 2 === 0 ? 1 : -1) * 0.25;
  group.position.set(Math.cos(angle) * radius, heightOffset, Math.sin(angle) * radius);
  group.userData.projectTitle = project.title;

  const material = new THREE.MeshStandardMaterial({
    color: project.accent,
    emissive: project.accent,
    emissiveIntensity: 0.7,
    roughness: 0.18,
    metalness: 0.85,
  });

  const shard = new THREE.Mesh(new THREE.IcosahedronGeometry(0.48, 1), material);
  shard.castShadow = true;
  shard.receiveShadow = true;
  shard.userData.projectTitle = project.title;
  group.add(shard);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.56, 1),
    new THREE.MeshBasicMaterial({ color: project.accent, wireframe: true, transparent: true, opacity: 0.32 })
  );
  group.add(wire);

  const light = new THREE.PointLight(project.accent, 5, 4);
  group.add(light);

  const label = makeTextSprite(project.title, project.accent, 'rgba(2, 3, 5, 0.82)');
  label.position.set(0, -0.85, 0);
  label.scale.set(1.1, 0.25, 1);
  group.add(label);

  group.userData = { projectTitle: project.title, shard, wire, material, light, label };
  root.add(group);
  return group;
});

const floor = new THREE.Mesh(
  new THREE.RingGeometry(1.8, 4.8, 120),
  new THREE.MeshBasicMaterial({ color: '#0a2d35', transparent: true, opacity: 0.35, side: THREE.DoubleSide })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.65;
scene.add(floor);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function makeTextSprite(text, color, background) {
  const textureCanvas = document.createElement('canvas');
  const context = textureCanvas.getContext('2d');
  const ratio = window.devicePixelRatio || 1;
  textureCanvas.width = 512 * ratio;
  textureCanvas.height = 128 * ratio;
  context.scale(ratio, ratio);
  context.clearRect(0, 0, 512, 128);
  context.fillStyle = background;
  roundRect(context, 18, 22, 476, 78, 14);
  context.fill();
  context.strokeStyle = color;
  context.globalAlpha = 0.7;
  context.stroke();
  context.globalAlpha = 1;
  context.fillStyle = '#f8fbff';
  context.font = '800 34px Inter, Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 256, 62, 430);

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.renderOrder = 2;
  return sprite;
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function setActiveProject(index) {
  activeIndex = index;
  const project = portfolio.projects[index];
  projectTitle.textContent = project.title;
  projectDescription.textContent = project.description;
  projectType.textContent = project.type;
  projectYear.textContent = project.year;
  projectRepo.href = project.repo;
  projectRepo.setAttribute('aria-label', `Open ${project.title} GitHub repository`);
  projectLiveLabel.textContent = project.liveLabel || 'Live';
  projectLive.classList.toggle('project-link-disabled', Boolean(project.liveDisabled));
  if (project.liveDisabled) {
    projectLive.removeAttribute('href');
    projectLive.setAttribute('aria-disabled', 'true');
    projectLive.setAttribute('tabindex', '-1');
    projectLive.setAttribute('aria-label', `${project.title} live demo is currently unavailable`);
  } else {
    projectLive.href = project.live;
    projectLive.removeAttribute('aria-disabled');
    projectLive.removeAttribute('tabindex');
    projectLive.setAttribute('aria-label', `Open ${project.title} live site`);
  }
  accentRingMaterial.color.set(project.accent);
  coreMaterial.attenuationColor = new THREE.Color(project.accent);

  tagRow.replaceChildren();
  project.tags.forEach((tag) => {
    const chip = document.createElement('span');
    chip.className = 'capsule';
    chip.textContent = tag;
    tagRow.append(chip);
  });

  [...projectSwitcher.children].forEach((button, buttonIndex) => {
    button.classList.toggle('dot-active', buttonIndex === index);
  });
}

function onPointerMove(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const targets = projectShards.map((group) => group.userData.shard);
  const hit = raycaster.intersectObjects(targets, false)[0];
  canvas.style.cursor = hit ? 'pointer' : 'grab';
  if (hit) {
    const title = hit.object.userData.projectTitle;
    const projectIndex = portfolio.projects.findIndex((p) => p.title === title);
    if (projectIndex !== -1) setActiveProject(projectIndex);
  }
}

function onPointerDown(event) {
  onPointerMove(event);
}

canvas.addEventListener('pointermove', onPointerMove);
canvas.addEventListener('pointerdown', onPointerDown);

function resize() {
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  const wideLayout = width >= 960;
  root.position.x = wideLayout ? 0.3 : 0;
  root.position.y = wideLayout ? -0.02 : 0.08;
  camera.position.set(wideLayout ? 0.3 : 0, 1.25, wideLayout ? 9.2 : 8.6);
  controls.target.set(wideLayout ? 0.3 : 0, 0, 0);
  camera.updateProjectionMatrix();
  controls.update();
}

window.addEventListener('resize', resize);

const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();
  core.rotation.y = elapsed * 0.26;
  core.rotation.z = Math.sin(elapsed * 0.28) * 0.05;
  skillRing.rotation.z = elapsed * 0.22;
  stars.rotation.y = elapsed * 0.018;
  floor.rotation.z = elapsed * 0.05;

  const currentProject = portfolio.projects[activeIndex];
  projectShards.forEach((group, index) => {
    const isActive = currentProject && currentProject.title === group.userData.projectTitle;
    const targetScale = isActive ? 1.35 : 1.0;
    group.rotation.y = elapsed * 0.35 + index;
    group.rotation.x = Math.sin(elapsed * 0.4 + index) * 0.18;
    group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    group.userData.material.emissiveIntensity = THREE.MathUtils.lerp(
      group.userData.material.emissiveIntensity,
      isActive ? 1.4 : 0.65,
      0.08
    );
    group.userData.wire.material.opacity = THREE.MathUtils.lerp(
      group.userData.wire.material.opacity,
      isActive ? 0.6 : 0.28,
      0.08
    );
    group.userData.light.intensity = THREE.MathUtils.lerp(group.userData.light.intensity, isActive ? 8 : 3.5, 0.08);
  });

  controls.update();
  renderer.render(scene, camera);
  if (!firstFrameRendered) {
    firstFrameRendered = true;
    window.__PORTFOLIO_READY = true;
  }
  requestAnimationFrame(animate);
}

setActiveProject(0);
resize();
fallback.hidden = true;
animate();
