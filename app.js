import { PROJECTS } from './data/projects.js';

const I18N = {
  en: {
    pageTitle: 'mjavadz — Web Architecture, From Idea to Live Product | mjavadz.cv',
    skipLink: 'Skip to main content',
    navProjects: 'Projects',
    navStack: 'Capabilities',
    navAbout: 'About',
    navContact: 'Contact',
    cmdLabel: 'Jump',
    cmdAria: 'Open quick jump (Command K)',
    cmdPlaceholder: 'Search projects, stack, or sections...',
    cmdDialogTitle: 'Quick jump to projects',
    cmdEmpty: 'No matching projects found.',
    langSwitch: 'فارسی',
    langAria: 'Switch language to Persian',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    heroBadge: 'Available for web & Web3 engineering',
    heroTitleLine1: 'Engineering fast,',
    heroTitleLine2: 'intentional web products',
    heroTitleLine3: 'built to ship.',
    heroLead:
      'Full-stack developer crafting React interfaces, multi-chain DeFi flows, Chrome extensions, and fast static sites — engineered with clean architecture from first pixel to live domain.',
    ctaWork: 'Explore Projects',
    ctaGithub: 'GitHub',
    ctaEmail: 'Email Me',
    profileRole: 'Web & Product Developer',
    profileBio: 'The less you know, the more you wonder.',
    statProjects: 'Projects',
    statLive: 'Live Sites',
    statFocus: 'Core Stack',
    radarTitle: 'Core Toolchain',
    projectsKicker: 'Selected Work',
    projectsTitle: 'Selected Projects',
    projectsSub:
      'Production websites, multi-chain DeFi interfaces, browser extensions, and developer tools built and shipped by mjavadz.',
    filterAll: 'All',
    filterWeb: 'Web Apps',
    filterCrypto: 'Crypto & DeFi',
    filterTools: 'Tools & Bots',
    filterCreative: 'Art & Showcase',
    btnDetails: 'Details',
    btnLive: 'Live Site',
    btnRepo: 'GitHub',
    liveBadge: 'Live',
    stackKicker: 'Engineering',
    stackTitle: 'Capabilities & Stack',
    stackSub: 'Focused on clean UI architecture, accessibility, RTL/LTR precision, and zero-bloat deployment.',
    stack1Title: 'Frontend Systems',
    stack1Desc: 'React 19, TypeScript, Vite, Tailwind CSS, responsive CSS Grid/Flexbox, and bilingual RTL/LTR i18n.',
    stack2Title: 'Web3 & Markets',
    stack2Desc: 'Non-custodial DEX flows across EVM, Solana & TON, Lightweight Charts, and real-time asset dashboards.',
    stack3Title: 'Extensions & Bots',
    stack3Desc: 'Manifest V3 Chrome extensions with Background Service Workers, Python FastAPI services, and Telegram Mini Apps.',
    stack4Title: 'Edge & Static Hosting',
    stack4Desc: 'GitHub Pages, Cloudflare Pages & Functions, SEO metadata, JSON-LD, and performance-first static delivery.',
    aboutKicker: 'Background',
    aboutTitle: 'About mjavadz',
    aboutP1:
      'I design and engineer end-to-end digital products — from high-conversion commercial storefronts to multi-chain DeFi interfaces and privacy-first browser tools.',
    aboutBullet1: 'Clean, accessible UI architecture with native light/dark theming and crisp RTL/LTR precision.',
    aboutBullet2: 'Performance-first delivery across static sites, edge functions, and full-stack web applications.',
    aboutBullet3: 'Practical engineering focused on maintainability, real-world speed, and reliable deployment.',
    contactTitle: 'Connect',
    dialogHighlights: 'Key Highlights',
    dialogTech: 'Tech Stack',
    dialogClose: 'Close dialog'
  },
  fa: {
    pageTitle: 'mjavadz — معماری وب؛ از ایده تا محصول زنده | mjavadz.cv',
    skipLink: 'پرش به محتوای اصلی',
    navProjects: 'پروژه‌ها',
    navStack: 'مهارت‌ها',
    navAbout: 'درباره من',
    navContact: 'تماس',
    cmdLabel: 'جستجو',
    cmdAria: 'باز کردن جستجوی سریع',
    cmdPlaceholder: 'جستجوی پروژه، تکنولوژی یا بخش...',
    cmdDialogTitle: 'پرش سریع به پروژه‌ها',
    cmdEmpty: 'پروژه‌ای با این عبارت پیدا نشد.',
    langSwitch: 'EN',
    langAria: 'تغییر زبان به انگلیسی',
    themeToDark: 'تغییر به حالت تیره',
    themeToLight: 'تغییر به حالت روشن',
    heroBadge: 'آماده همکاری در پروژه‌های وب و وب۳',
    heroTitleLine1: 'معماری و ساخت',
    heroTitleLine2: 'محصولات وبِ سریع و ماندگار',
    heroTitleLine3: 'از ایده تا استقرار نهایی.',
    heroLead:
      'طراحی و توسعه رابط‌های React، پلتفرم‌های فروشگاهی، پروتکل‌های دیفای و افزونه‌های مرورگر — با تمرکز بر سرعت واقعی، دیزاین دقیق و استقرار پایدار.',
    ctaWork: 'مشاهده پروژه‌ها',
    ctaGithub: 'گیتهاب',
    ctaEmail: 'ایمیل مستقیم',
    profileRole: 'توسعه‌دهنده وب و محصول',
    profileBio: 'هرچه کمتر بدانی، بیشتر شگفت‌زده می‌شوی.',
    statProjects: 'پروژه منتخب',
    statLive: 'سایت آنلاین',
    statFocus: 'تکنولوژی اصلی',
    radarTitle: 'ابزارهای اصلی',
    projectsKicker: 'نمونه‌کارهای منتخب',
    projectsTitle: 'پروژه‌ها و وب‌سایت‌ها',
    projectsSub:
      'مجموعه‌ای از وب‌سایت‌های تجاری، وب‌اپلیکیشن‌ها و ابزارهای متن‌باز ساخته‌شده توسط mjavadz همراه با لینک دمو و سورس‌کد.',
    filterAll: 'همه',
    filterWeb: 'وب‌اپ و فروشگاه',
    filterCrypto: 'کریپتو و دیفای',
    filterTools: 'ابزار و ربات',
    filterCreative: 'هنر و نمایشگاهی',
    btnDetails: 'جزئیات',
    btnLive: 'مشاهده سایت',
    btnRepo: 'سورس گیتهاب',
    liveBadge: 'آنلاین',
    stackKicker: 'توانمندی‌های فنی',
    stackTitle: 'تخصص و پشته فناوری',
    stackSub: 'تمرکز بر معماری تمیز فرانت‌اند، دسترس‌پذیری، پشتیبانی دقیق از فارسی RTL و دیپلوی سریع.',
    stack1Title: 'سیستم‌های فرانت‌اند',
    stack1Desc: 'توسعه با React 19، TypeScript، Vite، Tailwind CSS و پیاده‌سازی دوزبانه دقیق RTL/LTR.',
    stack2Title: 'وب۳ و بازارهای مالی',
    stack2Desc: 'رابط‌های سواپ غیرحضانتی روی شبکه‌های EVM، سولانا و TON، نمودارهای مالی و داشبوردهای لحظه‌ای.',
    stack3Title: 'اکستنشن و ربات تلگرام',
    stack3Desc: 'افزونه‌های Manifest V3 کروم با Service Worker، بک‌اند FastAPI پایتون و مینی‌اپ تلگرام.',
    stack4Title: 'میزبانی ابری و استاتیک',
    stack4Desc: 'راه‌اندازی و دیپلوی روی GitHub Pages و Cloudflare Pages/Functions با سئو و سرعت بالا.',
    aboutKicker: 'معرفی',
    aboutTitle: 'درباره من',
    aboutP1:
      'محصولات دیجیتال را از طراحی هویت بصری و رابط کاربری تا پیاده‌سازی فنی و استقرار نهایی می‌سازم؛ از فروشگاه‌های مدرن و پلتفرم‌های املاک تا رابط‌های دیفای.',
    aboutBullet1: 'معماری رابط کاربری دسترس‌پذیر با پشتیبانی دقیق از فارسی RTL و تم روشن/تاریک استاندارد.',
    aboutBullet2: 'اجرای پرسرعت روی سایت‌های استاتیک، Edge Functions و سرویس‌های فول‌استک.',
    aboutBullet3: 'کدنویسی تمیز، قابل نگهداری و بهینه برای تجربه روان در موبایل و دسکتاپ.',
    contactTitle: 'ارتباط با من',
    dialogHighlights: 'ویژگی‌های کلیدی',
    dialogTech: 'تکنولوژی‌ها',
    dialogClose: 'بستن پنجره'
  }
};

const STORAGE_LANG_KEY = 'portfolio-lang';
const STORAGE_SCHEME_KEY = 'color-scheme';

let currentLang = detectInitialLang();
let currentFilter = 'all';

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore when site data storage is restricted
  }
}

function safeStorageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore when site data storage is restricted
  }
}

function detectInitialLang() {
  const saved = safeStorageGet(STORAGE_LANG_KEY);
  if (saved === 'en' || saved === 'fa') {
    return saved;
  }
  const browserLang = (navigator.language || '').toLowerCase();
  return browserLang.startsWith('fa') ? 'fa' : 'en';
}

function getSystemColorScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getRenderedColorScheme() {
  const stored = safeStorageGet(STORAGE_SCHEME_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return getSystemColorScheme();
}

function applyColorSchemeMeta(value) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value === 'light' || value === 'dark' ? value : 'light dark';
  }
}

function initColorSchemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const rendered = getRenderedColorScheme();
    const target = rendered === 'dark' ? 'light' : 'dark';
    const system = getSystemColorScheme();

    if (target === system) {
      safeStorageRemove(STORAGE_SCHEME_KEY);
      applyColorSchemeMeta('light dark');
    } else {
      safeStorageSet(STORAGE_SCHEME_KEY, target);
      applyColorSchemeMeta(target);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_SCHEME_KEY) {
      applyColorSchemeMeta(event.newValue || 'light dark');
    }
  });
}

function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, val] of Object.entries(attrs)) {
    el.setAttribute(key, String(val));
  }
  return el;
}

function buildProjectArtwork(project) {
  const svg = createSvgElement('svg', {
    viewBox: '0 0 640 280',
    'aria-hidden': 'true',
    preserveAspectRatio: 'xMidYMid slice'
  });

  const bg = createSvgElement('rect', {
    width: '640',
    height: '280',
    fill: project.accentSoft
  });
  svg.appendChild(bg);

  for (let x = 80; x < 640; x += 80) {
    svg.appendChild(
      createSvgElement('line', {
        x1: x,
        y1: 0,
        x2: x,
        y2: 280,
        stroke: project.accent,
        'stroke-opacity': '0.16',
        'stroke-width': '1'
      })
    );
  }
  for (let y = 70; y < 280; y += 70) {
    svg.appendChild(
      createSvgElement('line', {
        x1: 0,
        y1: y,
        x2: 640,
        y2: y,
        stroke: project.accent,
        'stroke-opacity': '0.16',
        'stroke-width': '1'
      })
    );
  }

  switch (project.id) {
    case 'rostara': {
      svg.appendChild(createSvgElement('circle', { cx: 320, cy: 140, r: 78, fill: 'none', stroke: project.accent, 'stroke-width': '2.5', 'stroke-opacity': '0.7' }));
      svg.appendChild(createSvgElement('path', { d: 'M320 198 C320 135 375 95 402 88 C395 142 355 182 320 198 Z', fill: project.accent, 'fill-opacity': '0.28', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('path', { d: 'M320 198 C320 142 268 106 242 98 C249 148 286 184 320 198 Z', fill: project.accent, 'fill-opacity': '0.18', stroke: project.accent, 'stroke-width': '2' }));
      break;
    }
    case 'payvand': {
      svg.appendChild(createSvgElement('circle', { cx: 245, cy: 140, r: 52, fill: 'none', stroke: project.accent, 'stroke-width': '2.5' }));
      svg.appendChild(createSvgElement('circle', { cx: 395, cy: 140, r: 52, fill: 'none', stroke: project.accent, 'stroke-width': '2.5' }));
      svg.appendChild(createSvgElement('path', { d: 'M297 140 L343 140 M331 128 L345 140 L331 152', fill: 'none', stroke: project.accent, 'stroke-width': '3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      svg.appendChild(createSvgElement('circle', { cx: 320, cy: 140, r: 88, fill: 'none', stroke: project.accent, 'stroke-dasharray': '6 6', 'stroke-opacity': '0.45' }));
      break;
    }
    case 'keepcoffee': {
      svg.appendChild(createSvgElement('rect', { x: 255, y: 102, width: 130, height: 96, rx: '22', fill: project.accent, 'fill-opacity': '0.2', stroke: project.accent, 'stroke-width': '2.5' }));
      svg.appendChild(createSvgElement('path', { d: 'M385 120 h20 a18 18 0 0 1 0 36 h-20', fill: 'none', stroke: project.accent, 'stroke-width': '2.5' }));
      svg.appendChild(createSvgElement('path', { d: 'M292 86 c0 -14 14 -14 14 -28 M324 86 c0 -14 14 -14 14 -28 M356 86 c0 -14 14 -14 14 -28', fill: 'none', stroke: project.accent, 'stroke-width': '2.2', 'stroke-linecap': 'round' }));
      break;
    }
    case 'amlakbamland': {
      svg.appendChild(createSvgElement('path', { d: 'M210 198 V126 L320 66 L430 126 V198 Z', fill: project.accent, 'fill-opacity': '0.16', stroke: project.accent, 'stroke-width': '2.5', 'stroke-linejoin': 'round' }));
      svg.appendChild(createSvgElement('rect', { x: 294, y: 138, width: 52, height: 60, rx: '4', fill: project.accent, 'fill-opacity': '0.28', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('line', { x1: 180, y1: 198, x2: 460, y2: 198, stroke: project.accent, 'stroke-width': '2', 'stroke-opacity': '0.7' }));
      break;
    }
    case 'ziguratgroup': {
      svg.appendChild(createSvgElement('rect', { x: 190, y: 184, width: 260, height: 34, rx: '4', fill: project.accent, 'fill-opacity': '0.18', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 225, y: 144, width: 190, height: 34, rx: '4', fill: project.accent, 'fill-opacity': '0.24', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 260, y: 104, width: 120, height: 34, rx: '4', fill: project.accent, 'fill-opacity': '0.32', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 295, y: 66, width: 50, height: 32, rx: '4', fill: project.accent, 'fill-opacity': '0.45', stroke: project.accent, 'stroke-width': '2' }));
      break;
    }
    case 'shahreterans': {
      svg.appendChild(createSvgElement('circle', { cx: 268, cy: 140, r: 54, fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('circle', { cx: 372, cy: 140, r: 54, fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('path', { d: 'M175 140 Q210 92 245 140 T315 140 T385 140 T455 140', fill: 'none', stroke: project.accent, 'stroke-width': '2.8', 'stroke-linecap': 'round' }));
      break;
    }
    case 'crypto-terminal': {
      svg.appendChild(createSvgElement('polyline', { points: '130,200 215,155 275,172 355,105 425,130 510,72', fill: 'none', stroke: project.accent, 'stroke-width': '3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      const bars = [
        [180, 175, 32],
        [240, 150, 56],
        [300, 132, 74],
        [360, 118, 88],
        [420, 145, 61],
        [480, 92, 114]
      ];
      for (const [bx, by, bh] of bars) {
        svg.appendChild(createSvgElement('rect', { x: bx, y: by, width: 16, height: bh, rx: 3, fill: project.accent, 'fill-opacity': '0.25' }));
      }
      break;
    }
    case 'x-smart-cleaner': {
      svg.appendChild(createSvgElement('path', { d: 'M320 58 L398 92 V146 C398 192 365 224 320 238 C275 224 242 192 242 146 V92 Z', fill: project.accent, 'fill-opacity': '0.2', stroke: project.accent, 'stroke-width': '2.5' }));
      svg.appendChild(createSvgElement('polyline', { points: '286,144 310,168 358,120', fill: 'none', stroke: project.accent, 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      break;
    }
    case 'entheogenous': {
      for (let i = 0; i < 5; i += 1) {
        const size = 34 + i * 24;
        svg.appendChild(
          createSvgElement('rect', {
            x: 320 - size,
            y: 140 - size,
            width: size * 2,
            height: size * 2,
            rx: '8',
            fill: 'none',
            stroke: project.accent,
            'stroke-width': '1.75',
            'stroke-opacity': String(0.9 - i * 0.14),
            transform: `rotate(${i * 15} 320 140)`
          })
        );
      }
      break;
    }
    case 'mersad-electric-tape': {
      svg.appendChild(createSvgElement('circle', { cx: 320, cy: 140, r: 76, fill: 'none', stroke: project.accent, 'stroke-width': '3' }));
      svg.appendChild(createSvgElement('circle', { cx: 320, cy: 140, r: 34, fill: 'none', stroke: project.accent, 'stroke-width': '2', 'stroke-dasharray': '5 4' }));
      svg.appendChild(createSvgElement('polygon', { points: '328,84 294,146 322,146 312,196 348,132 320,132', fill: project.accent, 'fill-opacity': '0.85' }));
      break;
    }
    default: {
      svg.appendChild(createSvgElement('rect', { x: 205, y: 74, width: 230, height: 132, rx: '14', fill: project.accent, 'fill-opacity': '0.16', stroke: project.accent, 'stroke-width': '2.2' }));
      svg.appendChild(createSvgElement('circle', { cx: 255, cy: 122, r: 16, fill: project.accent, 'fill-opacity': '0.55' }));
      svg.appendChild(createSvgElement('rect', { x: 288, y: 112, width: 112, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.65' }));
      svg.appendChild(createSvgElement('rect', { x: 288, y: 132, width: 78, height: 8, rx: '4', fill: project.accent, 'fill-opacity': '0.38' }));
      svg.appendChild(createSvgElement('rect', { x: 239, y: 164, width: 162, height: 18, rx: '9', fill: project.accent, 'fill-opacity': '0.32' }));
    }
  }

  return svg;
}

function getPreviewAddress(project) {
  if (project.liveLabel && project.liveLabel !== 'GitHub Pages') {
    return project.liveLabel;
  }
  if (project.liveUrl) {
    return project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  }
  return `github.com/mjavadz/${project.id}`;
}

function renderFilterCounts() {
  const counts = {
    all: PROJECTS.length,
    web: PROJECTS.filter((p) => p.category === 'web').length,
    crypto: PROJECTS.filter((p) => p.category === 'crypto').length,
    tools: PROJECTS.filter((p) => p.category === 'tools').length,
    creative: PROJECTS.filter((p) => p.category === 'creative').length
  };

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    const category = btn.dataset.filter;
    const countEl = btn.querySelector('.filter-count');
    if (countEl && category in counts) {
      countEl.textContent = String(counts[category]);
    }
    btn.setAttribute('aria-pressed', String(category === currentFilter));
  });
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const t = I18N[currentLang];
  const visible =
    currentFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === currentFilter);

  grid.replaceChildren();

  visible.forEach((project, idx) => {
    const copy = project[currentLang];
    const isFeatured = currentFilter === 'all' && idx === 0;

    const card = document.createElement('article');
    card.className = isFeatured ? 'bento-card project-card project-card--featured' : 'bento-card project-card';
    card.style.setProperty('--card-accent', project.accent);

    const preview = document.createElement('div');
    preview.className = 'card-preview';

    const chrome = document.createElement('div');
    chrome.className = 'browser-chrome';
    chrome.setAttribute('aria-hidden', 'true');

    const dots = document.createElement('div');
    dots.className = 'browser-dots';
    dots.append(document.createElement('span'), document.createElement('span'), document.createElement('span'));

    const urlPill = document.createElement('span');
    urlPill.className = 'browser-url';
    urlPill.setAttribute('dir', 'ltr');
    urlPill.textContent = getPreviewAddress(project);

    chrome.append(dots, urlPill);

    const canvas = document.createElement('div');
    canvas.className = 'preview-canvas';
    canvas.appendChild(buildProjectArtwork(project));

    preview.append(chrome, canvas);

    const body = document.createElement('div');
    body.className = 'card-body';

    const metaRow = document.createElement('div');
    metaRow.className = 'card-meta-row';

    const category = document.createElement('span');
    category.className = 'card-category';
    category.textContent = copy.categoryLabel;
    metaRow.appendChild(category);

    if (project.liveUrl) {
      const liveIndicator = document.createElement('span');
      liveIndicator.className = 'live-indicator';
      liveIndicator.textContent = t.liveBadge;
      metaRow.appendChild(liveIndicator);
    }

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = copy.title;

    const summary = document.createElement('p');
    summary.className = 'card-summary';
    summary.textContent = copy.summary;

    const bodyNodes = [metaRow, title, summary];

    if (isFeatured && copy.highlights?.length) {
      const highlightList = document.createElement('ul');
      highlightList.className = 'card-highlights';
      highlightList.setAttribute('role', 'list');
      for (const item of copy.highlights.slice(0, 2)) {
        const li = document.createElement('li');
        li.textContent = item;
        highlightList.appendChild(li);
      }
      bodyNodes.push(highlightList);
    }

    const tags = document.createElement('ul');
    tags.className = 'tag-list';
    tags.setAttribute('role', 'list');
    for (const tech of project.stack.slice(0, 4)) {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = tech;
      tags.appendChild(li);
    }
    bodyNodes.push(tags);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'card-btn';
    detailBtn.textContent = t.btnDetails;
    detailBtn.setAttribute('aria-label', `${t.btnDetails}: ${copy.title}`);
    detailBtn.addEventListener('click', () => openProjectDialog(project));
    actions.appendChild(detailBtn);

    if (project.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.className = 'card-btn card-btn--live';
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.textContent = `${t.btnLive} (${project.liveLabel})`;
      actions.appendChild(liveLink);
    }

    if (project.repoUrl) {
      const repoLink = document.createElement('a');
      repoLink.className = 'card-btn';
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = t.btnRepo;
      repoLink.setAttribute('aria-label', `${t.btnRepo}: ${copy.title}`);
      actions.appendChild(repoLink);
    }

    bodyNodes.push(actions);
    body.append(...bodyNodes);
    card.append(preview, body);
    grid.appendChild(card);
  });
}

function openProjectDialog(project) {
  const dialog = document.getElementById('project-dialog');
  if (!dialog) return;

  const t = I18N[currentLang];
  const copy = project[currentLang];

  document.getElementById('dialog-category').textContent = copy.categoryLabel;
  document.getElementById('dialog-title').textContent = copy.title;
  document.getElementById('dialog-tagline').textContent = copy.tagline;
  document.getElementById('dialog-summary').textContent = copy.summary;
  document.getElementById('dialog-highlights-heading').textContent = t.dialogHighlights;
  document.getElementById('dialog-stack-heading').textContent = t.dialogTech;
  document.getElementById('dialog-close-btn').setAttribute('aria-label', t.dialogClose);

  const highlightsEl = document.getElementById('dialog-highlights');
  highlightsEl.replaceChildren();
  for (const item of copy.highlights) {
    const li = document.createElement('li');
    li.textContent = item;
    highlightsEl.appendChild(li);
  }

  const stackEl = document.getElementById('dialog-stack');
  stackEl.replaceChildren();
  for (const tech of project.stack) {
    const li = document.createElement('li');
    li.className = 'tag';
    li.textContent = tech;
    stackEl.appendChild(li);
  }

  const footer = document.getElementById('dialog-footer');
  footer.replaceChildren();

  if (project.liveUrl) {
    const live = document.createElement('a');
    live.className = 'btn btn--primary';
    live.href = project.liveUrl;
    live.target = '_blank';
    live.rel = 'noopener noreferrer';
    live.textContent = `${t.btnLive} — ${project.liveLabel}`;
    footer.appendChild(live);
  }

  if (project.repoUrl) {
    const repo = document.createElement('a');
    repo.className = project.liveUrl ? 'btn btn--secondary' : 'btn btn--primary';
    repo.href = project.repoUrl;
    repo.target = '_blank';
    repo.rel = 'noopener noreferrer';
    repo.textContent = t.btnRepo;
    footer.appendChild(repo);
  }

  dialog.showModal();
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = I18N[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (key in t) {
      node.textContent = t[key];
    }
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = t.langSwitch;
    langBtn.setAttribute('aria-label', t.langAria);
  }

  const cmdTrigger = document.getElementById('cmd-trigger');
  if (cmdTrigger) {
    cmdTrigger.setAttribute('aria-label', t.cmdAria);
  }

  const cmdInput = document.getElementById('cmd-input');
  if (cmdInput) {
    cmdInput.placeholder = t.cmdPlaceholder;
  }

  renderFilterCounts();
  renderProjects();
  renderCommandResults(cmdInput ? cmdInput.value : '');
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter || 'all';
      renderFilterCounts();
      renderProjects();
    });
  });
}

function initDialog() {
  const dialog = document.getElementById('project-dialog');
  const closeBtn = document.getElementById('dialog-close-btn');
  if (!dialog || !closeBtn) return;

  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

function initPointerSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.addEventListener('pointermove', (event) => {
    const card = event.target instanceof Element ? event.target.closest('.bento-card') : null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
}

function initScrollspy() {
  const navLinks = document.querySelectorAll('.primary-nav a');
  if (!navLinks.length) return;

  if (CSS.supports('scroll-target-group: auto')) {
    const syncAriaCurrent = () => {
      const active = document.querySelector('.primary-nav a:target-current');
      navLinks.forEach((link) => {
        link.setAttribute('aria-current', link === active ? 'true' : 'false');
      });
    };
    syncAriaCurrent();
    document.addEventListener('scrollend', syncAriaCurrent);
    return;
  }

  const targets = ['#projects', '#capabilities', '#about', '#contact']
    .map((sel) => document.querySelector(sel))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('target-current', isActive);
            link.setAttribute('aria-current', String(isActive));
          });
        }
      }
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );

  targets.forEach((el) => observer.observe(el));
}

function renderCommandResults(query = '') {
  const list = document.getElementById('cmd-results');
  const dialog = document.getElementById('cmd-dialog');
  if (!list || !dialog) return;

  const t = I18N[currentLang];
  const q = query.trim().toLowerCase();
  const matches = PROJECTS.filter((project) => {
    if (!q) return true;
    const copy = project[currentLang];
    return (
      copy.title.toLowerCase().includes(q) ||
      copy.tagline.toLowerCase().includes(q) ||
      project.stack.some((s) => s.toLowerCase().includes(q))
    );
  });

  list.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement('li');
    empty.className = 'card-summary';
    empty.style.padding = '0.85rem';
    empty.textContent = t.cmdEmpty;
    list.appendChild(empty);
    return;
  }

  for (const project of matches) {
    const copy = project[currentLang];
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-item-btn';

    const left = document.createElement('span');
    left.textContent = copy.title;

    const right = document.createElement('span');
    right.className = 'cmd-item-meta';
    right.textContent = project.liveLabel || copy.categoryLabel;

    btn.append(left, right);
    btn.addEventListener('click', () => {
      dialog.close();
      openProjectDialog(project);
    });
    li.appendChild(btn);
    list.appendChild(li);
  }
}

function initCommandPalette() {
  const trigger = document.getElementById('cmd-trigger');
  const dialog = document.getElementById('cmd-dialog');
  const closeBtn = document.getElementById('cmd-close-btn');
  const input = document.getElementById('cmd-input');
  if (!trigger || !dialog || !closeBtn || !input) return;

  const openCmd = () => {
    input.value = '';
    renderCommandResults('');
    dialog.showModal();
    input.focus();
  };

  trigger.addEventListener('click', openCmd);
  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  input.addEventListener('input', () => renderCommandResults(input.value));

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) {
        dialog.close();
      } else {
        openCmd();
      }
    }
  });
}

function initLanguageToggle() {
  const langBtn = document.getElementById('lang-toggle');
  if (!langBtn) return;

  langBtn.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'fa' : 'en';
    safeStorageSet(STORAGE_LANG_KEY, next);
    applyLanguage(next);
  });
}

initColorSchemeToggle();
initFilters();
initDialog();
initPointerSpotlight();
initScrollspy();
initCommandPalette();
initLanguageToggle();
applyLanguage(currentLang);
