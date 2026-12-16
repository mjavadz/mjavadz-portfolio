export const PROJECTS = [
  {
    id: 'rostara',
    category: 'web',
    previewImage: './assets/previews/rostara.webp',
    repoUrl: 'https://github.com/mjavadz/rostara',
    liveUrl: 'https://rostara.ir',
    liveLabel: 'rostara.ir',
    accent: '#00754a',
    accentSoft: 'rgba(0, 117, 74, 0.14)',
    stack: ['React 19', 'Vite 7', 'Tailwind CSS', 'Framer Motion', 'i18next', 'Supabase'],
    en: {
      title: 'Rostara',
      categoryLabel: 'Web App · E-Commerce',
      tagline: 'Organic living, microgreens & urban farming storefront',
      summary:
        'Bilingual wellness storefront featuring fresh microgreens, functional mushrooms, active ferments, and home growing kits.',
      highlights: [
        'Botanical design system with warm ivory light mode and velvet dark mode',
        'Full EN/FA i18next localization with dedicated cart, auth, and theme contexts',
        'Supabase auth and database persistence paired with smooth Framer Motion UI'
      ]
    },
    fa: {
      title: 'رُستارا (Rostara)',
      categoryLabel: 'وب‌اپ · فروشگاه سلامت',
      tagline: 'پلتفرم تخصصی میکروگرین، غذای زنده و کشاورزی خانگی',
      summary:
        'فروشگاه دوزبانه تغذیه طبیعی و سبک زندگی سالم؛ شامل ریزسبزی‌های تازه، قارچ‌های دارویی، تخمیری‌ها و کیت‌های پرورش خانگی.',
      highlights: [
        'طراحی الهام‌گرفته از برندهای ارگانیک با تم روشن کرم و حالت شب مخملی',
        'پشتیبانی کامل از فارسی و انگلیسی با مدیریت سبد خرید، حساب کاربری و تم',
        'اتصال به دیتابیس و احراز هویت Supabase همراه با انیمیشن‌های روان Framer Motion'
      ]
    }
  },
  {
    id: 'payvand',
    category: 'crypto',
    previewImage: './assets/previews/payvand.webp',
    repoUrl: 'https://github.com/mjavadz/PayVand',
    liveUrl: 'https://javadnode.top',
    liveLabel: 'javadnode.top',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.14)',
    stack: ['React 19', 'Vite 6', 'Tailwind CSS', 'Cloudflare Pages', 'Cloudflare Functions'],
    en: {
      title: 'PayVand Protocol',
      categoryLabel: 'Web3 · Cross-Chain DEX',
      tagline: 'Non-custodial multi-chain swap & privacy token interface',
      summary:
        'Non-custodial swap interface spanning 15 DeFi ecosystems including TON, Solana, EVM chains, Zcash Shielded, and TRON.',
      highlights: [
        'Direct wallet signing against STON.fi, DeDust, Jupiter, and Uniswap v3 liquidity',
        'Edge API proxy layer on Cloudflare Functions for fast, CORS-free routing',
        'Built-in Anti-Taint guide, Telegram Stars desk, and live order tracking'
      ]
    },
    fa: {
      title: 'پروتکل پی‌وند (PayVand)',
      categoryLabel: 'وب۳ · صرافی غیرحضانتی',
      tagline: 'سواپ چندزنجیره‌ای غیرحضانتی و مبادله توکن‌های محرمانه',
      summary:
        'رابط غیرحضانتی تبادل رمزارز روی ۱۵ شبکه دیفای از جمله TON، سولانا، اتریوم/EVM، زی‌کش محرمانه و ترون بدون نگهداری دارایی.',
      highlights: [
        'امضای مستقیم تراکنش با کیف‌پول شخصی روی استخرهای STON.fi، Jupiter و Uniswap v3',
        'پروکسی امن APIها روی Cloudflare Functions برای دسترسی سریع و پایدار',
        'همراه با راهنمای ضد فریز (Anti-Taint)، میز استارز تلگرام و رهگیری آن‌چین سفارش'
      ]
    }
  },
  {
    id: 'keepcoffee',
    category: 'web',
    previewImage: './assets/previews/keepcoffee.webp',
    repoUrl: 'https://github.com/mjavadz/keepcoffee',
    liveUrl: 'https://keepc.ir',
    liveLabel: 'keepc.ir',
    accent: '#b45309',
    accentSoft: 'rgba(180, 83, 9, 0.14)',
    stack: ['React 19', 'Vite 8', 'React Router 7', 'React Helmet', 'JSON-LD', 'WebP'],
    en: {
      title: 'Keep Coffee',
      categoryLabel: 'Web App · Specialty Store',
      tagline: 'Fast multi-page Persian/RTL specialty coffee storefront',
      summary:
        'Multi-page coffee shop featuring route-level code splitting, adaptive light/dark themes, and instant WhatsApp/Telegram checkout.',
      highlights: [
        'Route-split pages for storefront, product detail, blog, club, and wholesale',
        'Self-hosted WebP imagery and bespoke inline SVG icons with zero icon bloat',
        'SEO metadata and Schema.org JSON-LD powered by react-helmet-async'
      ]
    },
    fa: {
      title: 'کیپ کافی (Keep Coffee)',
      categoryLabel: 'وب‌اپ · فروشگاه تخصصی قهوه',
      tagline: 'فروشگاه آنلاین چندصفحه‌ای قهوه تخصصی با سرعت بارگذاری بالا',
      summary:
        'فروشگاه تخصصی قهوه با تم روشن و تاریک، بارگذاری تفکیک‌شده مسیرها و ثبت سریع سفارش از طریق واتس‌اپ و تلگرام.',
      highlights: [
        'تفکیک هوشمند کد در صفحات فروشگاه، محصول، وبلاگ، باشگاه مشتریان و عمده‌فروشی',
        'تصاویر بهینه‌شده WebP و آیکون‌های اختصاصی SVG بدون کتابخانه‌های سنگین اضافه',
        'پیکربندی کامل سئوی فنی و داده‌های ساختاریافته JSON-LD برای موتورهای جستجو'
      ]
    }
  },
  {
    id: 'amlakbamland',
    category: 'web',
    previewImage: './assets/previews/amlakbamland.webp',
    repoUrl: null,
    liveUrl: 'https://amlakbamland.ir',
    liveLabel: 'amlakbamland.ir',
    accent: '#15803d',
    accentSoft: 'rgba(21, 128, 61, 0.14)',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 6', 'PHP & MySQL'],
    en: {
      title: 'Bamland Real Estate',
      categoryLabel: 'Web Platform · Real Estate',
      tagline: 'Real-estate advisory catalog, admin panel & brand studio',
      summary:
        'Full-stack real-estate platform combining an editorial property showcase with a PHP/MySQL listing dashboard.',
      highlights: [
        'Typed React 19 + TypeScript + React Router 7 frontend styled with Tailwind v4',
        'Lightweight PHP & MySQL backend with /admin listing and media management',
        'Dev-mode /studio builder for rapid white-label brand and color customization'
      ]
    },
    fa: {
      title: 'املاک باملند (Bamland)',
      categoryLabel: 'پلتفرم وب · مشاوره املاک',
      tagline: 'وب‌سایت تخصصی املاک با پنل مدیریت آگهی و استودیو برندینگ',
      summary:
        'پلتفرم فول‌استک معرفی و مشاوره املاک همراه با پنل ادمین اختصاصی ثبت آگهی و بک‌اند سبک PHP و MySQL.',
      highlights: [
        'فرانت‌اند مدرن با React 19، TypeScript، React Router 7 و Tailwind CSS v4',
        'بک‌اند PHP + MySQL و پنل مدیریت اختصاصی برای ثبت آگهی و تصاویر',
        'مجهز به ابزار /studio در محیط توسعه برای شخصی‌سازی سریع برند و رنگ‌بندی'
      ]
    }
  },
  {
    id: 'ziguratgroup',
    category: 'web',
    previewImage: './assets/previews/ziguratgroup.webp',
    repoUrl: null,
    liveUrl: 'https://ziguratgroup.ir',
    liveLabel: 'ziguratgroup.ir',
    accent: '#14b8a6',
    accentSoft: 'rgba(20, 184, 166, 0.14)',
    stack: ['HTML5', 'Modern CSS', 'Vanilla JS', 'RTL Dark UI', 'Schema.org JSON-LD'],
    en: {
      title: 'Zigurat Group',
      categoryLabel: 'Web Platform · Architecture',
      tagline: 'Villa architecture, renovation & infrastructure showcase',
      summary:
        'Dark-themed architectural platform for modern and neoclassical villa consulting, construction, and engineering in Kordan.',
      highlights: [
        'Luxury dark architectural aesthetic crafted for high-value villa projects',
        'Rich Schema.org LocalBusiness, Services, and FAQPage structured markup',
        'Fast static delivery with mobile-first layout and Open Graph previews'
      ]
    },
    fa: {
      title: 'گروه زیگورات (Zigurat Group)',
      categoryLabel: 'وب‌سایت · معماری و باغ‌ویلا',
      tagline: 'مرجع تخصصی طراحی، ساخت، بازسازی و زیرساخت باغ‌ویلا',
      summary:
        'وب‌سایت معماری با تم تیره برای مشاوره خرید و فروش، مشارکت در ساخت و اجرای ویلاهای مدرن و نئوکلاسیک در زعفرانیه و سهیلیه.',
      highlights: [
        'هویت بصری تیره و مینیمال متناسب با پروژه‌های لوکس معماری و ویلاسازی',
        'ساختار سئوی پیشرفته با اسکیمای LocalBusiness، خدمات و پرسش‌های متداول',
        'سرعت بارگذاری بالا و چیدمان کاملاً واکنش‌گرا در موبایل و دسکتاپ'
      ]
    }
  },
  {
    id: 'shahreterans',
    category: 'web',
    previewImage: './assets/previews/shahreterans.webp',
    repoUrl: null,
    liveUrl: 'https://shahreterans.ir',
    liveLabel: 'shahreterans.ir',
    accent: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.14)',
    stack: ['PHP', 'HTML5', 'CSS3', 'WebP Optimization', 'Store JSON-LD'],
    en: {
      title: 'ShahreTrans',
      categoryLabel: 'Web Store · Power Hardware',
      tagline: 'Voltage stabilizer catalog & online proforma store',
      summary:
        'Technical e-commerce catalog for residential and industrial voltage stabilizers featuring brand comparison and proforma invoices.',
      highlights: [
        'Preloaded WebP hero visuals engineered for fast Largest Contentful Paint',
        'Multi-branch Store JSON-LD schema tuned for local and national search',
        'Instant online proforma invoice flow and power-sizing consultation'
      ]
    },
    fa: {
      title: 'شهر ترانس (ShahreTrans)',
      categoryLabel: 'فروشگاه · تجهیزات حفاظت برق',
      tagline: 'مرکز تخصصی فروش استابلایزر و ترانس برق با پیش‌فاکتور آنلاین',
      summary:
        'فروشگاه و کاتالوگ فنی استابلایزرهای خانگی، ویلایی و صنعتی با امکان مقایسه برندها و صدور آنلاین پیش‌فاکتور.',
      highlights: [
        'بهینه‌سازی تصاویر WebP و پیش‌بارگذاری المان‌های اصلی برای سرعت بالا',
        'پیاده‌سازی اسکیمای فروشگاهی چندشعبه‌ای Store JSON-LD برای سئوی محلی',
        'فرایند سریع صدور پیش‌فاکتور آنلاین و مشاوره انتخاب توان مناسب'
      ]
    }
  },
  {
    id: 'crypto-terminal',
    category: 'crypto',
    previewImage: './assets/previews/crypto-terminal.webp',
    repoUrl: 'https://github.com/mjavadz/crypto-terminal',
    liveUrl: null,
    liveLabel: null,
    accent: '#6366f1',
    accentSoft: 'rgba(99, 102, 241, 0.14)',
    stack: ['TypeScript', 'React 19', 'Vite 8', 'Tailwind CSS v4', 'Lightweight Charts', 'Zustand'],
    en: {
      title: 'Crypto Terminal',
      categoryLabel: 'Full-Stack · Market Analytics',
      tagline: 'Real-time crypto charting & TypeScript dashboard',
      summary:
        'Market analytics terminal pairing TradingView Lightweight Charts with Zustand state and a dedicated TypeScript backend.',
      highlights: [
        'Smooth high-frequency financial charts powered by lightweight-charts v5',
        'Lightweight reactive state management via Zustand and Axios',
        'End-to-end TypeScript codebase across frontend UI and backend API'
      ]
    },
    fa: {
      title: 'کریپتو ترمینال (Crypto Terminal)',
      categoryLabel: 'فول‌استک · تحلیل بازار رمزارز',
      tagline: 'داشبورد تحلیلی رمزارز با نمودارهای تعاملی و بک‌اند تایپ‌اسکریپت',
      summary:
        'ترمینال تحلیل بازار با ترکیب کتابخانه Lightweight Charts، مدیریت وضعیت Zustand و سرویس بک‌اند TypeScript.',
      highlights: [
        'رسم روان نمودارهای قیمتی و حجم بازار با کتابخانه Lightweight Charts v5',
        'مدیریت سریع داده‌ها و وضعیت رابط کاربری با Zustand و Axios',
        'معماری یکپارچه TypeScript در هر دو لایه فرانت‌اند و بک‌اند'
      ]
    }
  },
  {
    id: 'x-smart-cleaner',
    category: 'tools',
    previewImage: './assets/previews/x-smart-cleaner.webp',
    repoUrl: 'https://github.com/mjavadz/x-smart-cleaner',
    liveUrl: null,
    liveLabel: null,
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    stack: ['JavaScript', 'Chrome MV3', 'Service Worker', 'GraphQL', 'CSV Export', 'EN/FA i18n'],
    en: {
      title: 'X Smart Cleaner Pro',
      categoryLabel: 'Browser Extension · MV3',
      tagline: 'Zero-knowledge Chromium extension for X/Twitter cleanup',
      summary:
        '100% local Manifest V3 Chromium extension for safe non-follower cleanup with daily quotas, ghost detection, and Dry Run mode.',
      highlights: [
        'Executes locally in a Background Service Worker with zero external tracking',
        '24-hour safety limits, Smart 429 cooldown shield, and Ghost/Egg detector',
        'Dry Run CSV simulation, 1-click whitelist, and bilingual EN/FA UI'
      ]
    },
    fa: {
      title: 'پالایشگر هوشمند X (X Smart Cleaner)',
      categoryLabel: 'اکستنشن کروم · MV3',
      tagline: 'افزونه ۱۰۰٪ محلی برای شناسایی و آنفالوی ایمن در X / توییتر',
      summary:
        'اکستنشن متن‌باز Manifest V3 برای پالایش ایمن فالوئینگ‌ها با سقف ۲۴ ساعته، تشخیص اکانت‌های غیرفعال و حالت شبیه‌سازی.',
      highlights: [
        'اجرای کاملاً محلی در پس‌زمینه مرورگر بدون ارسال هیچ داده‌ای به سرور خارجی',
        'سقف ایمنی روزانه، توقف هوشمند هنگام لیمیت ۴۲۹ و تشخیص اکانت‌های بی‌عکس',
        'شبیه‌سازی بدون ریسک با خروجی CSV، وایت‌لیست ۱-کلیکه و رابط دوزبانه'
      ]
    }
  },
  {
    id: 'entheogenous',
    category: 'creative',
    previewImage: './assets/previews/entheogenous.webp',
    repoUrl: 'https://github.com/mjavadz/entheogenous',
    liveUrl: 'https://mjavadz.github.io/entheogenous/',
    liveLabel: 'GitHub Pages',
    accent: '#a855f7',
    accentSoft: 'rgba(168, 85, 247, 0.14)',
    stack: ['HTML5', 'CSS Grid', 'Vanilla JS', 'WebP', 'GitHub Pages'],
    en: {
      title: 'Entheogenous — Fractal Art',
      categoryLabel: 'Creative · Editorial Gallery',
      tagline: 'Cinematic darkroom showcase for algorithmic fractal art',
      summary:
        'Ultra-fast single-file darkroom gallery presenting high-resolution mathematical fractal stills and motion loops on pure #000.',
      highlights: [
        'Pure black darkroom canvas engineered for maximum luminous color contrast',
        'Dedicated Photos and Motions collections backed by WebP thumbnails',
        'Zero-dependency HTML5, CSS Grid, and Vanilla JS hosted on GitHub Pages'
      ]
    },
    fa: {
      title: 'گالری هنر فرکتال Entheogenous',
      categoryLabel: 'خلاقانه · گالری نمایشگاهی',
      tagline: 'گالری دارک‌روم برای نمایش آثار هنری الگوریتمی و فرکتال',
      summary:
        'گالری تک‌فایلی و فوق‌سریع با پس‌زمینه مشکی مطلق (#000) برای نمایش تصاویر باکیفیت و لوپ‌های موشن فرکتال.',
      highlights: [
        'بوم تمام‌مشکی دارک‌روم برای بیشترین درخشش و کنتراست آثار گرافیکی',
        'بخش‌های مجزا برای تصاویر ثابت (Photos) و موشن‌ها با پیش‌نمایش WebP',
        'پیاده‌سازی خالص با HTML5، CSS Grid و جاوااسکریپت بدون هیچ وابستگی اضافه'
      ]
    }
  },
  {
    id: 'mersad-electric-tape',
    category: 'web',
    previewImage: './assets/previews/mersad-electric-tape.webp',
    repoUrl: 'https://github.com/mjavadz/mersad-electric-tape',
    liveUrl: 'https://mjavadz.github.io/mersad-electric-tape/',
    liveLabel: 'GitHub Pages',
    accent: '#eab308',
    accentSoft: 'rgba(234, 179, 8, 0.16)',
    stack: ['HTML5', 'Tailwind CSS', 'Vazirmatn', 'Custom SVG', 'GitHub Pages'],
    en: {
      title: 'Mersad Electric',
      categoryLabel: 'Landing · Industrial B2B',
      tagline: 'B2B showcase for industrial heat-resistant electrical tape',
      summary:
        'Responsive RTL manufacturing landing page featuring product specs, wholesale ordering, and a custom SVG brand emblem.',
      highlights: [
        'High-contrast dark industrial theme paired with electric gold accents',
        'Custom vector SVG logo paired with clean Vazirmatn Persian typography',
        'Lightweight static bundle deployed directly on GitHub Pages'
      ]
    },
    fa: {
      title: 'مرصاد الکتریک (Mersad Electric)',
      categoryLabel: 'لندینگ · صنعتی و B2B',
      tagline: 'معرفی خط تولید و فروش عمده چسب برق نسوز و صنعتی',
      summary:
        'صفحه معرفی واکنش‌گرا برای کارخانه چسب برق صنعتی؛ شامل کاتالوگ محصولات، جدول مشخصات فنی و ثبت سفارش عمده.',
      highlights: [
        'هویت بصری صنعتی با تم تیره و رنگ تاکیدی زرد الکتریک پرکنتراست',
        'لوگوی وکتور اختصاصی SVG همراه با تایپوگرافی استاندارد وزیرمتن',
        'ساختار سبک استاتیک با بارگذاری آنی روی GitHub Pages'
      ]
    }
  },
  {
    id: 'nerkh-rooz',
    category: 'tools',
    previewImage: './assets/previews/nerkh-rooz.webp',
    repoUrl: 'https://github.com/mjavadz/nerkh-rooz',
    liveUrl: null,
    liveLabel: null,
    accent: '#f97316',
    accentSoft: 'rgba(249, 115, 22, 0.14)',
    stack: ['Python', 'FastAPI', 'Uvicorn', 'Telegram Bot', 'Mini App', 'Nginx'],
    en: {
      title: 'Nerkh Rooz',
      categoryLabel: 'Bot · Telegram Mini App',
      tagline: 'Live BTC/ETH, USDT & 18K gold tracker inside Telegram',
      summary:
        'Telegram Bot and Mini App backed by FastAPI + Uvicorn to deliver live cryptocurrency and Iranian market rates.',
      highlights: [
        'FastAPI + Uvicorn API upstream behind Nginx serving the Mini App frontend',
        'Real-time tracking for Bitcoin, Ethereum, Tether (Toman), and 18K gold',
        'Production-ready systemd deployment architecture for Ubuntu VPS'
      ]
    },
    fa: {
      title: 'نرخ روز (Nerkh Rooz)',
      categoryLabel: 'ربات · مینی‌اپ تلگرام',
      tagline: 'نمایش لحظه‌ای قیمت ارز، طلا و رمزارز در ربات و مینی‌اپ تلگرام',
      summary:
        'ربات تلگرام و مینی‌اپ سبک با بک‌اند FastAPI برای پایش لحظه‌ای قیمت بیت‌کوین، اتریوم، تتر و طلای ۱۸ عیار.',
      highlights: [
        'سرویس API پرسرعت با FastAPI و Uvicorn در کنار مینی‌اپ استاتیک پشت Nginx',
        'به‌روزرسانی هم‌زمان نرخ دلاری رمزارزها و نرخ تومانی تتر و طلای ۱۸ عیار',
        'آماده اجرا و مدیریت پایدار به‌عنوان سرویس systemd روی سرور لینوکس'
      ]
    }
  }
];
