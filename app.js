import { PROJECTS } from './data/projects.js';

const I18N = {
  en: {
    pageTitle: 'mjavadz — Web & AI Product Engineering Services',
    skipLink: 'Skip to main content',
    brandRole: 'Web & AI Product Engineering',
    navProjects: 'Work',
    navStack: 'Expertise',
    navAbout: 'About',
    cmdLabel: 'Jump',
    cmdAria: 'Open quick jump (Command K)',
    cmdPlaceholder: 'Search projects, stack, or sections...',
    cmdDialogTitle: 'Quick jump to projects',
    cmdEmpty: 'No matching projects found.',
    langSwitch: 'فارسی',
    langAria: 'Switch language to Persian',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    heroTitleLine1: 'Designing, building & scaling',
    heroTitleLine2: 'web products & AI services',
    heroTitleLine3: 'with modern tools, from idea to launch & support.',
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
    aboutKicker: 'About & Connect',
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
    pageTitle: 'mjavadz — مهندسی و خدمات محصولات وب و هوش مصنوعی',
    skipLink: 'پرش به محتوای اصلی',
    brandRole: 'مهندسی محصولات وب و هوشواره‌ها',
    navProjects: 'نمونه‌کارها',
    navStack: 'تخصص‌ها',
    navAbout: 'درباره و ارتباط',
    cmdLabel: 'جستجو',
    cmdAria: 'باز کردن جستجوی سریع',
    cmdPlaceholder: 'جستجوی پروژه، تکنولوژی یا بخش...',
    cmdDialogTitle: 'پرش سریع به پروژه‌ها',
    cmdEmpty: 'پروژه‌ای با این عبارت پیدا نشد.',
    langSwitch: 'EN',
    langAria: 'تغییر زبان به انگلیسی',
    themeToDark: 'تغییر به حالت تیره',
    themeToLight: 'تغییر به حالت روشن',
    heroTitleLine1: 'طراحی، ساخت و توسعه',
    heroTitleLine2: 'محصولات تحت وب و خدمات هوش مصنوعی',
    heroTitleLine3: 'با به‌روزترین امکانات از ایده تا اجرا و پشتیبانی.',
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
    aboutKicker: 'درباره و ارتباط',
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

function buildPreviewImage(project, copy, isEager) {
  const img = document.createElement('img');
  img.className = 'preview-img';
  img.src = project.previewImage;
  img.alt = `${copy.title} — ${copy.tagline}`;
  img.width = 960;
  img.height = 570;
  if (isEager) {
    img.fetchPriority = 'high';
    img.loading = 'eager';
  } else {
    img.loading = 'lazy';
    img.decoding = 'async';
  }
  return img;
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
    canvas.appendChild(buildPreviewImage(project, copy, idx === 0));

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

  const previewImg = document.getElementById('dialog-preview-img');
  if (previewImg) {
    previewImg.src = project.previewImage;
    previewImg.alt = `${copy.title} — ${copy.tagline}`;
  }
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

  const targets = ['#projects', '#capabilities', '#about']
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
