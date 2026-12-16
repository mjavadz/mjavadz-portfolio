import { PROJECTS } from './data/projects.js';

const I18N = {
  en: {
    pageTitle: 'mjavadz — Crafting High-Impact Web & Web3 Products',
    skipLink: 'Skip to main content',
    brandRole: 'Product Engineer',
    navProjects: 'Work',
    navStack: 'Expertise',
    navAbout: 'About',
    navContact: 'Connect',
    cmdLabel: 'Jump',
    cmdAria: 'Open quick jump (Command K)',
    cmdPlaceholder: 'Search projects, stack, or sections...',
    cmdDialogTitle: 'Quick jump to projects',
    cmdEmpty: 'No matching projects found.',
    langSwitch: 'فارسی',
    langAria: 'Switch language to Persian',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    heroBadge: 'Available for web & Web3 builds',
    heroTitleLine1: 'Crafting fast,',
    heroTitleLine2: 'high-impact web products',
    heroTitleLine3: 'built to ship.',
    heroLead:
      'Design-minded engineer building React web apps, e-commerce platforms, DeFi interfaces, and Chrome extensions — focused on speed, craft, and clean execution.',
    ctaWork: 'View Selected Work',
    ctaGithub: 'GitHub',
    ctaEmail: 'Email Me',
    profileRole: 'Web & Product Developer',
    profileBio: 'The less you know, the more you wonder.',
    statProjects: 'Projects',
    statLive: 'Live Sites',
    statFocus: 'Core Stack',
    radarTitle: 'Core Toolchain',
    radarBadge: 'Production Stack',
    projectsKicker: 'Selected Work',
    projectsTitle: 'Projects & Products',
    projectsSub:
      'Commercial websites, DeFi interfaces, browser extensions, and developer tools designed and shipped from scratch.',
    filterAll: 'All',
    filterWeb: 'Web Apps',
    filterCrypto: 'Crypto & DeFi',
    filterTools: 'Tools & Bots',
    filterCreative: 'Art & Showcase',
    featuredBadge: 'Featured',
    btnDetails: 'Details',
    btnLive: 'Live Site',
    btnRepo: 'GitHub',
    liveBadge: 'Live',
    stackKicker: 'Expertise',
    stackTitle: 'Skills & Architecture',
    stackSub: 'Focused on clean UI engineering, fast load times, and responsive clarity across desktop and mobile.',
    stack1Title: 'UI & Frontend Engineering',
    stack1Desc: 'React 19, TypeScript, Vite, and Tailwind CSS — built with responsive grids and bilingual RTL/LTR precision.',
    stack2Title: 'Web3 & Live Dashboards',
    stack2Desc: 'Non-custodial DEX interfaces across EVM, Solana & TON paired with interactive Lightweight Charts.',
    stack3Title: 'Extensions & Automation',
    stack3Desc: 'Privacy-first Chrome MV3 extensions with background workers, FastAPI backends, and Telegram Mini Apps.',
    stack4Title: 'Performance, SEO & Edge',
    stack4Desc: 'Static & edge delivery on GitHub Pages and Cloudflare with Schema.org JSON-LD and Core Web Vitals tuning.',
    aboutKicker: 'Background',
    aboutTitle: 'About Me',
    aboutP1:
      'I take digital products from visual direction and interface design all the way to clean code and live deployment — from modern storefronts to Web3 protocols.',
    aboutBullet1: 'Accessible interfaces with adaptive light/dark themes and seamless bilingual RTL/LTR support.',
    aboutBullet2: 'Fast, lightweight delivery tuned for real-world mobile and desktop performance.',
    aboutBullet3: 'Maintainable architecture backed by modern web standards and reliable hosting.',
    contactTitle: 'Connect',
    dialogHighlights: 'Key Highlights',
    dialogTech: 'Tech Stack',
    dialogClose: 'Close dialog'
  },
  fa: {
    pageTitle: 'mjavadz — طراحی و مهندسی محصولات وب و وب۳',
    skipLink: 'پرش به محتوای اصلی',
    brandRole: 'مهندس محصول وب',
    navProjects: 'نمونه‌کارها',
    navStack: 'تخصص‌ها',
    navAbout: 'درباره من',
    navContact: 'ارتباط',
    cmdLabel: 'جستجو',
    cmdAria: 'باز کردن جستجوی سریع',
    cmdPlaceholder: 'جستجوی پروژه، تکنولوژی یا بخش...',
    cmdDialogTitle: 'پرش سریع به پروژه‌ها',
    cmdEmpty: 'پروژه‌ای با این عبارت پیدا نشد.',
    langSwitch: 'EN',
    langAria: 'تغییر زبان به انگلیسی',
    themeToDark: 'تغییر به حالت تیره',
    themeToLight: 'تغییر به حالت روشن',
    heroBadge: 'در دسترس برای پروژه‌های وب و وب۳',
    heroTitleLine1: 'ساخت محصولات وبِ',
    heroTitleLine2: 'سریع، دقیق و ماندگار',
    heroTitleLine3: 'از ایده تا اجرا.',
    heroLead:
      'طراحی و پیاده‌سازی وب‌اپلیکیشن‌ها، فروشگاه‌های آنلاین، رابط‌های دیفای و ابزارهای مرورگر — با تمرکز بر سرعت بالا، تجربه کاربری تمیز و اجرای بی‌نقص.',
    ctaWork: 'مشاهده نمونه‌کارها',
    ctaGithub: 'گیتهاب',
    ctaEmail: 'ارسال ایمیل',
    profileRole: 'طراح و توسعه‌دهنده وب',
    profileBio: 'هر چه کمتر بدانی، شگفتی بیشتر است.',
    statProjects: 'پروژه فعال',
    statLive: 'سایت آنلاین',
    statFocus: 'تکنولوژی اصلی',
    radarTitle: 'ابزارهای کلیدی',
    radarBadge: 'پشته تولید',
    projectsKicker: 'نمونه‌کارها',
    projectsTitle: 'پروژه‌ها و محصولات',
    projectsSub:
      'وب‌سایت‌های تجاری، پلتفرم‌های دیفای و ابزارهایی که از صفر طراحی، کدنویسی و منتشر کرده‌ام.',
    filterAll: 'همه',
    filterWeb: 'وب‌اپ و فروشگاه',
    filterCrypto: 'کریپتو و دیفای',
    filterTools: 'ابزار و ربات',
    filterCreative: 'هنر و نمایشگاهی',
    featuredBadge: 'پروژه شاخص',
    btnDetails: 'جزئیات',
    btnLive: 'مشاهده سایت',
    btnRepo: 'سورس گیتهاب',
    liveBadge: 'آنلاین',
    stackKicker: 'تخصص‌ها',
    stackTitle: 'مهارت‌ها و ابزارها',
    stackSub: 'معماری تمیز فرانت‌اند، سرعت بارگذاری بالا و تجربه کاربری دقیق در موبایل و دسکتاپ.',
    stack1Title: 'رابط کاربری و فرانت‌اند',
    stack1Desc: 'توسعه با React 19، TypeScript، Vite و Tailwind CSS با چیدمان واکنش‌گرا و دوزبانه.',
    stack2Title: 'وب۳ و داشبوردهای مالی',
    stack2Desc: 'طراحی رابط‌های غیرحضانتی روی EVM، سولانا و TON همراه با نمودارهای لحظه‌ای.',
    stack3Title: 'اکستنشن و ربات تلگرام',
    stack3Desc: 'ساخت افزونه‌های مرورگر (MV3)، سرویس‌های FastAPI پایتون و مینی‌اپ‌های تلگرام.',
    stack4Title: 'عملکرد، سئو و استقرار',
    stack4Desc: 'میزبانی سریع روی GitHub Pages و Cloudflare با سئوی ساختاری و بهینه‌سازی Core Web Vitals.',
    aboutKicker: 'معرفی',
    aboutTitle: 'درباره من',
    aboutP1:
      'محصولات دیجیتال را از ایده و هویت بصری تا کدنویسی و انتشار نهایی می‌سازم؛ از فروشگاه‌های مدرن و پلتفرم‌های املاک تا رابط‌های مالی و وب۳.',
    aboutBullet1: 'رابط کاربری تمیز و دقیق با تم روشن و تاریک و پشتیبانی کامل از فارسی و انگلیسی.',
    aboutBullet2: 'سرعت بارگذاری بالا در موبایل و دسکتاپ با بهینه‌سازی تصاویر و کدها.',
    aboutBullet3: 'کدنویسی خوانا، استاندارد و آماده نگهداری در مقیاس واقعی.',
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
      // Botanical storefront mockup: hero panel + 3 organic product tiles + leaf motif
      svg.appendChild(createSvgElement('rect', { x: 48, y: 34, width: 544, height: 212, rx: '16', fill: project.accent, 'fill-opacity': '0.09', stroke: project.accent, 'stroke-opacity': '0.35', 'stroke-width': '1.5' }));
      svg.appendChild(createSvgElement('rect', { x: 74, y: 58, width: 170, height: 14, rx: '7', fill: project.accent, 'fill-opacity': '0.65' }));
      svg.appendChild(createSvgElement('rect', { x: 74, y: 84, width: 220, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.3' }));
      svg.appendChild(createSvgElement('rect', { x: 74, y: 112, width: 104, height: 28, rx: '14', fill: project.accent, 'fill-opacity': '0.85' }));
      for (let i = 0; i < 3; i += 1) {
        svg.appendChild(createSvgElement('rect', { x: 74 + i * 112, y: 158, width: 98, height: 64, rx: '10', fill: project.accent, 'fill-opacity': '0.18', stroke: project.accent, 'stroke-opacity': '0.32' }));
      }
      svg.appendChild(createSvgElement('circle', { cx: 485, cy: 132, r: 62, fill: project.accent, 'fill-opacity': '0.12', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('path', { d: 'M485 174 C485 126 528 96 548 90 C542 132 512 162 485 174 Z', fill: project.accent, 'fill-opacity': '0.36', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('path', { d: 'M485 174 C485 130 444 102 424 96 C430 136 458 164 485 174 Z', fill: project.accent, 'fill-opacity': '0.22', stroke: project.accent, 'stroke-width': '2' }));
      break;
    }
    case 'payvand': {
      // Multi-chain DEX swap widget wireframe
      svg.appendChild(createSvgElement('rect', { x: 165, y: 34, width: 310, height: 212, rx: '18', fill: project.accent, 'fill-opacity': '0.09', stroke: project.accent, 'stroke-opacity': '0.4', 'stroke-width': '1.6' }));
      svg.appendChild(createSvgElement('rect', { x: 187, y: 56, width: 266, height: 56, rx: '12', fill: project.accent, 'fill-opacity': '0.16', stroke: project.accent, 'stroke-opacity': '0.35' }));
      svg.appendChild(createSvgElement('circle', { cx: 215, cy: 84, r: 14, fill: project.accent, 'fill-opacity': '0.7' }));
      svg.appendChild(createSvgElement('rect', { x: 240, y: 76, width: 88, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.55' }));
      svg.appendChild(createSvgElement('rect', { x: 374, y: 74, width: 60, height: 16, rx: '8', fill: project.accent, 'fill-opacity': '0.35' }));
      svg.appendChild(createSvgElement('circle', { cx: 320, cy: 126, r: 16, fill: project.accent, 'fill-opacity': '0.88' }));
      svg.appendChild(createSvgElement('path', { d: 'M320 119 v14 M314 127 l6 6 6-6', stroke: '#ffffff', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      svg.appendChild(createSvgElement('rect', { x: 187, y: 140, width: 266, height: 56, rx: '12', fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-opacity': '0.35' }));
      svg.appendChild(createSvgElement('circle', { cx: 215, cy: 168, r: 14, fill: project.accent, 'fill-opacity': '0.45' }));
      svg.appendChild(createSvgElement('rect', { x: 240, y: 160, width: 102, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.45' }));
      svg.appendChild(createSvgElement('rect', { x: 187, y: 208, width: 266, height: 24, rx: '12', fill: project.accent, 'fill-opacity': '0.78' }));
      break;
    }
    case 'keepcoffee': {
      // Specialty coffee storefront cards + cup emblem
      svg.appendChild(createSvgElement('rect', { x: 60, y: 42, width: 320, height: 196, rx: '14', fill: project.accent, 'fill-opacity': '0.1', stroke: project.accent, 'stroke-opacity': '0.35' }));
      for (let i = 0; i < 2; i += 1) {
        svg.appendChild(createSvgElement('rect', { x: 82 + i * 144, y: 66, width: 130, height: 148, rx: '12', fill: project.accent, 'fill-opacity': '0.16', stroke: project.accent, 'stroke-opacity': '0.3' }));
        svg.appendChild(createSvgElement('rect', { x: 96 + i * 144, y: 82, width: 102, height: 74, rx: '8', fill: project.accent, 'fill-opacity': '0.24' }));
        svg.appendChild(createSvgElement('rect', { x: 96 + i * 144, y: 170, width: 78, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.6' }));
        svg.appendChild(createSvgElement('rect', { x: 96 + i * 144, y: 190, width: 52, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.35' }));
      }
      svg.appendChild(createSvgElement('rect', { x: 425, y: 108, width: 112, height: 84, rx: '20', fill: project.accent, 'fill-opacity': '0.22', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('path', { d: 'M537 124 h18 a15 15 0 0 1 0 30 h-18', fill: 'none', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('path', { d: 'M456 94 c0 -12 12 -12 12 -24 M482 94 c0 -12 12 -12 12 -24 M508 94 c0 -12 12 -12 12 -24', fill: 'none', stroke: project.accent, 'stroke-width': '2.2', 'stroke-linecap': 'round' }));
      break;
    }
    case 'amlakbamland': {
      // Real-estate listing gallery + editorial roofline
      svg.appendChild(createSvgElement('path', { d: 'M125 212 V124 L235 58 L345 124 V212 Z', fill: project.accent, 'fill-opacity': '0.16', stroke: project.accent, 'stroke-width': '2.4', 'stroke-linejoin': 'round' }));
      svg.appendChild(createSvgElement('rect', { x: 208, y: 146, width: 54, height: 66, rx: '4', fill: project.accent, 'fill-opacity': '0.32', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 375, y: 54, width: 195, height: 72, rx: '12', fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-opacity': '0.38' }));
      svg.appendChild(createSvgElement('rect', { x: 393, y: 74, width: 96, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.65' }));
      svg.appendChild(createSvgElement('rect', { x: 393, y: 94, width: 142, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.32' }));
      svg.appendChild(createSvgElement('rect', { x: 375, y: 142, width: 195, height: 72, rx: '12', fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-opacity': '0.38' }));
      svg.appendChild(createSvgElement('rect', { x: 393, y: 162, width: 112, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.65' }));
      svg.appendChild(createSvgElement('rect', { x: 393, y: 182, width: 132, height: 10, rx: '5', fill: project.accent, 'fill-opacity': '0.32' }));
      break;
    }
    case 'ziguratgroup': {
      svg.appendChild(createSvgElement('rect', { x: 140, y: 188, width: 360, height: 32, rx: '5', fill: project.accent, 'fill-opacity': '0.18', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 185, y: 148, width: 270, height: 32, rx: '5', fill: project.accent, 'fill-opacity': '0.24', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 230, y: 108, width: 180, height: 32, rx: '5', fill: project.accent, 'fill-opacity': '0.32', stroke: project.accent, 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: 275, y: 68, width: 90, height: 32, rx: '5', fill: project.accent, 'fill-opacity': '0.45', stroke: project.accent, 'stroke-width': '2' }));
      break;
    }
    case 'shahreterans': {
      svg.appendChild(createSvgElement('rect', { x: 86, y: 46, width: 468, height: 188, rx: '16', fill: project.accent, 'fill-opacity': '0.09', stroke: project.accent, 'stroke-opacity': '0.35' }));
      svg.appendChild(createSvgElement('circle', { cx: 268, cy: 140, r: 54, fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('circle', { cx: 372, cy: 140, r: 54, fill: project.accent, 'fill-opacity': '0.14', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('path', { d: 'M140 140 Q180 88 220 140 T300 140 T380 140 T460 140 T500 140', fill: 'none', stroke: project.accent, 'stroke-width': '3', 'stroke-linecap': 'round' }));
      break;
    }
    case 'crypto-terminal': {
      svg.appendChild(createSvgElement('rect', { x: 64, y: 36, width: 512, height: 208, rx: '14', fill: project.accent, 'fill-opacity': '0.08', stroke: project.accent, 'stroke-opacity': '0.32' }));
      svg.appendChild(createSvgElement('rect', { x: 86, y: 54, width: 92, height: 14, rx: '7', fill: project.accent, 'fill-opacity': '0.55' }));
      svg.appendChild(createSvgElement('rect', { x: 190, y: 54, width: 64, height: 14, rx: '7', fill: project.accent, 'fill-opacity': '0.28' }));
      svg.appendChild(createSvgElement('polyline', { points: '96,198 185,152 252,170 338,104 416,132 528,74', fill: 'none', stroke: project.accent, 'stroke-width': '3.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      const bars = [
        [150, 178, 42],
        [218, 152, 68],
        [286, 134, 86],
        [354, 120, 100],
        [422, 148, 72],
        [490, 98, 122]
      ];
      for (const [bx, by, bh] of bars) {
        svg.appendChild(createSvgElement('rect', { x: bx, y: by, width: 18, height: bh, rx: 4, fill: project.accent, 'fill-opacity': '0.26' }));
      }
      break;
    }
    case 'x-smart-cleaner': {
      svg.appendChild(createSvgElement('rect', { x: 86, y: 42, width: 468, height: 196, rx: '16', fill: project.accent, 'fill-opacity': '0.08', stroke: project.accent, 'stroke-opacity': '0.32' }));
      svg.appendChild(createSvgElement('path', { d: 'M186 74 L244 98 V138 C244 174 218 198 186 210 C154 198 128 174 128 138 V98 Z', fill: project.accent, 'fill-opacity': '0.22', stroke: project.accent, 'stroke-width': '2.4' }));
      svg.appendChild(createSvgElement('polyline', { points: '160,140 178,158 214,122', fill: 'none', stroke: project.accent, 'stroke-width': '3.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      svg.appendChild(createSvgElement('rect', { x: 282, y: 86, width: 224, height: 16, rx: '8', fill: project.accent, 'fill-opacity': '0.22' }));
      svg.appendChild(createSvgElement('rect', { x: 282, y: 86, width: 146, height: 16, rx: '8', fill: project.accent, 'fill-opacity': '0.78' }));
      svg.appendChild(createSvgElement('rect', { x: 282, y: 124, width: 188, height: 12, rx: '6', fill: project.accent, 'fill-opacity': '0.35' }));
      svg.appendChild(createSvgElement('rect', { x: 282, y: 152, width: 154, height: 12, rx: '6', fill: project.accent, 'fill-opacity': '0.25' }));
      svg.appendChild(createSvgElement('rect', { x: 282, y: 180, width: 112, height: 22, rx: '11', fill: project.accent, 'fill-opacity': '0.45' }));
      break;
    }
    case 'entheogenous': {
      svg.appendChild(createSvgElement('rect', { x: 60, y: 26, width: 520, height: 228, rx: '14', fill: '#050507', stroke: project.accent, 'stroke-opacity': '0.35' }));
      for (let i = 0; i < 6; i += 1) {
        const size = 28 + i * 21;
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
            'stroke-opacity': String(0.92 - i * 0.12),
            transform: `rotate(${i * 15} 320 140)`
          })
        );
      }
      break;
    }
    case 'mersad-electric-tape': {
      svg.appendChild(createSvgElement('circle', { cx: 230, cy: 140, r: 74, fill: project.accent, 'fill-opacity': '0.12', stroke: project.accent, 'stroke-width': '3' }));
      svg.appendChild(createSvgElement('circle', { cx: 230, cy: 140, r: 32, fill: 'none', stroke: project.accent, 'stroke-width': '2', 'stroke-dasharray': '5 4' }));
      svg.appendChild(createSvgElement('polygon', { points: '238,84 204,146 232,146 222,196 258,132 230,132', fill: project.accent, 'fill-opacity': '0.9' }));
      svg.appendChild(createSvgElement('rect', { x: 344, y: 78, width: 196, height: 20, rx: '6', fill: project.accent, 'fill-opacity': '0.55' }));
      svg.appendChild(createSvgElement('rect', { x: 344, y: 116, width: 164, height: 14, rx: '5', fill: project.accent, 'fill-opacity': '0.28' }));
      svg.appendChild(createSvgElement('rect', { x: 344, y: 144, width: 178, height: 14, rx: '5', fill: project.accent, 'fill-opacity': '0.28' }));
      svg.appendChild(createSvgElement('rect', { x: 344, y: 176, width: 112, height: 24, rx: '12', fill: project.accent, 'fill-opacity': '0.78' }));
      break;
    }
    default: {
      // Telegram Mini App live rates frame
      svg.appendChild(createSvgElement('rect', { x: 196, y: 32, width: 248, height: 216, rx: '22', fill: project.accent, 'fill-opacity': '0.12', stroke: project.accent, 'stroke-width': '2.2' }));
      svg.appendChild(createSvgElement('rect', { x: 222, y: 58, width: 196, height: 34, rx: '10', fill: project.accent, 'fill-opacity': '0.26' }));
      svg.appendChild(createSvgElement('rect', { x: 222, y: 106, width: 196, height: 34, rx: '10', fill: project.accent, 'fill-opacity': '0.2' }));
      svg.appendChild(createSvgElement('rect', { x: 222, y: 154, width: 196, height: 34, rx: '10', fill: project.accent, 'fill-opacity': '0.16' }));
      svg.appendChild(createSvgElement('rect', { x: 274, y: 204, width: 92, height: 20, rx: '10', fill: project.accent, 'fill-opacity': '0.75' }));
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

    const badges = document.createElement('div');
    badges.className = 'card-badges';

    if (isFeatured) {
      const featuredBadge = document.createElement('span');
      featuredBadge.className = 'featured-badge';
      featuredBadge.textContent = t.featuredBadge;
      badges.appendChild(featuredBadge);
    }

    if (project.liveUrl) {
      const liveIndicator = document.createElement('span');
      liveIndicator.className = 'live-indicator';
      liveIndicator.textContent = t.liveBadge;
      badges.appendChild(liveIndicator);
    }

    if (badges.childElementCount > 0) {
      metaRow.appendChild(badges);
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
