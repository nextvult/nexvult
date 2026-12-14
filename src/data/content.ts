export type Lang = 'uz' | 'ru' | 'en';

export const LANGS: Lang[] = ['uz', 'ru', 'en'];

export const LANG_LABELS: Record<Lang, { short: string; native: string }> = {
  uz: { short: 'UZ', native: 'O‘zbekcha' },
  ru: { short: 'RU', native: 'Русский' },
  en: { short: 'EN', native: 'English' },
};

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  stack: string[];
  deliverables: string[];
  icon: 'code' | 'smartphone' | 'database' | 'palette' | 'shopping-bag' | 'cpu';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'crm' | 'mobile' | 'ecommerce';
  categoryLabel: string;
  impactMetric: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  results: string[];
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  layerLabel: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface SiteCopy {
  nav: {
    home: string;
    services: string;
    portfolio: string;
    about: string;
    process: string;
    faq: string;
    contact: string;
    cta: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2Accent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  servicesSection: {
    title: string;
    titleAccent: string;
    subtitle: string;
    requestServiceCta: string;
    items: ServiceItem[];
  };
  portfolioSection: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    viewAll: string;
    conceptBadge: string;
    filtersLabel: string;
    filters: { id: 'all' | 'crm' | 'mobile' | 'ecommerce'; label: string }[];
    items: ProjectItem[];
    challengeLabel: string;
    solutionLabel: string;
    resultsLabel: string;
    startSimilarCta: string;
  };
  partnerSection: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    cta: string;
    pillars: PillarItem[];
  };
  processSection: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  footer: {
    tagline: string;
    copyright: string;
    privacy: string;
    terms: string;
    themeLabel: string;
    darkLabel: string;
    lightLabel: string;
    homeLabel: string;
    navLabel: string;
    langLabel: string;
  };
  modal: {
    projectTitle: string;
    projectSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    serviceLabel: string;
    budgetLabel: string;
    budgets: string[];
    briefLabel: string;
    briefPlaceholder: string;
    submit: string;
    cancel: string;
    successTitle: string;
    successBody: string;
    doneButton: string;
    errors: {
      name: string;
      contact: string;
      brief: string;
    };
    demoTitle: string;
    demoSubtitle: string;
  };
}

export const SITE_COPY: Record<Lang, SiteCopy> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About',
      process: 'Process',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Let’s talk',
    },
    hero: {
      kicker: 'Digital engineering studio',
      titleLine1: 'Innovating Tomorrow.',
      titleLine2Accent: 'Building Today.',
      subtitle:
        'We build fast websites, mobile apps and custom CRMs that help your business grow.',
      primaryCta: 'Start a project',
      secondaryCta: 'Interactive showcase',
    },
    servicesSection: {
      title: 'Complete IT Solutions',
      titleAccent: 'for Your Business.',
      subtitle: 'Everything from idea to launch, in one team.',
      requestServiceCta: 'Choose this service',
      items: [
        {
          id: 'web',
          title: 'Web Development',
          shortDesc: 'Fast websites and SaaS portals.',
          stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
          deliverables: ['Responsive custom frontend', 'SEO and fast loading', 'Admin dashboard (CMS)'],
          icon: 'code',
        },
        {
          id: 'mobile',
          title: 'Mobile Apps',
          shortDesc: 'Smooth iOS and Android apps.',
          stack: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
          deliverables: ['iOS and Android build', 'Offline mode and sync', 'Store release'],
          icon: 'smartphone',
        },
        {
          id: 'crm',
          title: 'CRM & ERP Systems',
          shortDesc: 'Automate sales, stock and clients.',
          stack: ['PostgreSQL', 'TypeScript', 'GraphQL', 'Redis'],
          deliverables: ['Roles and branch access', 'Auto lead routing and KPIs', 'Telegram and IP telephony integration'],
          icon: 'database',
        },
        {
          id: 'design',
          title: 'UI/UX Design',
          shortDesc: 'Clear interfaces and design systems.',
          stack: ['Figma', 'Design Tokens', 'Motion', 'UX Audit'],
          deliverables: ['User flows', 'Clickable Figma prototype', 'Dark and light design system'],
          icon: 'palette',
        },
        {
          id: 'ecommerce',
          title: 'Online Stores',
          shortDesc: 'Stores with payments and delivery.',
          stack: ['Next.js', 'Payme / Click', 'PostgreSQL', 'Edge CDN'],
          deliverables: ['Catalog and instant search', 'Local and card payments', 'Stock and courier sync'],
          icon: 'shopping-bag',
        },
        {
          id: 'custom',
          title: 'Custom Software & AI',
          shortDesc: 'Custom tools, APIs and AI bots.',
          stack: ['Python', 'Go', 'Gemini AI', 'Docker'],
          deliverables: ['API integrations', 'AI document assistants', 'Monitoring and security'],
          icon: 'cpu',
        },
      ],
    },
    portfolioSection: {
      kicker: 'Concept work',
      title: 'Concept projects.',
      titleAccent: 'Sample work.',
      subtitle:
        'NEXVULT is a new team. These are concept and demo projects that show what we can build for web, mobile and CRM.',
      viewAll: 'Start a project',
      conceptBadge: 'Concept',
      filtersLabel: 'Project categories',
      filters: [
        { id: 'all', label: 'All work' },
        { id: 'crm', label: 'CRM & SaaS' },
        { id: 'mobile', label: 'Mobile apps' },
        { id: 'ecommerce', label: 'E-commerce' },
      ],
      challengeLabel: 'Challenge',
      solutionLabel: 'Solution',
      resultsLabel: 'What this concept demonstrates',
      startSimilarCta: 'Build a similar project',
      items: [
        {
          id: 'fintech-crm',
          title: 'Synthesis Fintech & Treasury CRM',
          category: 'crm',
          categoryLabel: 'CRM & SaaS',
          impactMetric: 'Concept · CRM dashboard',
          image: '/images/project_fintech_crm_1797249825403.jpg',
          summary:
            'Concept for a real-time revenue analytics and client portfolio CRM for multi-currency financial teams.',
          challenge:
            'Account managers work from scattered spreadsheets, so reports arrive late and follow-ups are missed.',
          solution:
            'One CRM with live portfolio charts, automated risk scoring and role-based deal pipelines.',
          stack: ['React', 'TypeScript', 'PostgreSQL', 'WebSockets'],
          results: ['Real-time reports', 'Role-based access', 'Deal pipeline'],
        },
        {
          id: 'nova-mobile',
          title: 'Nova Workforce & Wellness App',
          category: 'mobile',
          categoryLabel: 'Mobile app',
          impactMetric: 'Concept · Mobile app',
          image: '/images/project_mobile_app_1797249825112.jpg',
          summary:
            'Concept for a cross-platform iOS and Android wellness companion with offline sync and team habit tracking.',
          challenge:
            'Many corporate wellness apps feel slow, so people stop opening them after the first weeks.',
          solution:
            'A smooth app with progress rings, quick team check-ins and smart push reminders.',
          stack: ['React Native', 'TypeScript', 'Firebase', 'Reanimated'],
          results: ['Offline mode and sync', 'Smooth animations', 'Smart reminders'],
        },
        {
          id: 'onyx-commerce',
          title: 'Onyx Audio Flagship Storefront',
          category: 'ecommerce',
          categoryLabel: 'E-commerce',
          impactMetric: 'Concept · Online store',
          image: '/images/project_ecommerce_platform_1797249825782.jpg',
          summary:
            'Concept for a high-contrast headless store for studio audio hardware with instant variant previews.',
          challenge:
            'Heavy store templates load slowly on mobile, and shoppers leave at checkout.',
          solution:
            'A fast storefront with quick page transitions, product comparison and one-step payment.',
          stack: ['Next.js', 'Tailwind CSS', 'Stripe', 'Edge CDN'],
          results: ['Fast page loading', 'Product comparison', 'Simple checkout'],
        },
        {
          id: 'logitrack-erp',
          title: 'LogiTrack Dispatch & Order CRM',
          category: 'crm',
          categoryLabel: 'Enterprise ERP',
          impactMetric: 'Concept · ERP system',
          image: '/images/project_enterprise_erp_1797249828525.jpg',
          summary:
            'Concept for a production, shipment routing and warehouse KPI platform for multiple regional hubs.',
          challenge:
            'Dispatchers cannot see live status between production stages and delivery couriers.',
          solution:
            'A Kanban-based control panel with live map routing, automatic alerts and invoicing.',
          stack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
          results: ['Live map tracking', 'Kanban order flow', 'Automatic invoicing'],
        },
      ],
    },
    partnerSection: {
      kicker: 'Why choose us',
      title: 'Your trusted',
      titleAccent: 'IT Partner.',
      subtitle:
        'Clean architecture, honest estimates and support after launch.',
      cta: 'Book a discovery call',
      pillars: [
        {
          id: 'individual',
          title: 'Individual approach',
          description: 'Every database schema, UI flow, and automation rule is tailored around your exact team workflows.',
          layerLabel: '01 · Discovery & Product Strategy',
        },
        {
          id: 'modern',
          title: 'Modern technologies',
          description: 'Type-safe TypeScript, React, cloud APIs and reliable databases.',
          layerLabel: '02 · Core Engineering Stack',
        },
        {
          id: 'quality',
          title: 'Quality-focused development',
          description: 'Automated tests, strict code reviews and UI polish before every release.',
          layerLabel: '03 · QA, Security & Performance',
        },
        {
          id: 'support',
          title: 'Support after launch',
          description: 'Post-launch support and updates as your product grows.',
          layerLabel: '04 · Cloud Ops & Scaling',
        },
      ],
    },
    processSection: {
      kicker: 'How we work',
      title: 'Transparent from kickoff to launch',
      subtitle: 'Regular demos, transparent stages, and full source-code ownership from day one.',
      steps: [
        {
          num: '01',
          title: 'Discovery & audit',
          description: 'We turn your business goals, user roles and technical scope into a clear plan.',
        },
        {
          num: '02',
          title: 'UI/UX design',
          description: 'Interactive Figma prototypes and visual systems validated with your team before we write any code.',
        },
        {
          num: '03',
          title: 'Development',
          description: 'Iterative sprints with live staging builds for web, mobile, and CRM modules.',
        },
        {
          num: '04',
          title: 'Launch & support',
          description: 'Safe deployment, team onboarding and support after launch (terms in the contract).',
        },
      ],
    },
    footer: {
      tagline: 'Building digital solutions for a smarter tomorrow.',
      copyright: '© 2026 NEXVULT. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      themeLabel: 'Theme',
      darkLabel: 'Dark',
      lightLabel: 'Light',
      homeLabel: 'NEXVULT home',
      navLabel: 'Footer navigation',
      langLabel: 'Language',
    },
    modal: {
      projectTitle: 'Start your project with NEXVULT',
      projectSubtitle: 'Share your goals and our team will prepare a scope and budget estimate.',
      nameLabel: 'Your name',
      namePlaceholder: 'Azizbek Karimov',
      contactLabel: 'Phone, Telegram or email',
      contactPlaceholder: 'aziz@company.uz or @username',
      serviceLabel: 'Project type',
      budgetLabel: 'Estimated scope',
      budgets: ['MVP / Landing ($2k–$5k)', 'Web / Mobile App ($5k–$15k)', 'Custom CRM / ERP ($15k+)', 'Need consultation'],
      briefLabel: 'Project brief',
      briefPlaceholder: 'Tell us what your business needs—website, mobile app, custom CRM, or integrations...',
      submit: 'Send request',
      cancel: 'Cancel',
      successTitle: 'Request received',
      successBody: 'Thank you! Our team will review your brief and get back to you soon.',
      doneButton: 'Back to site',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        contact: 'Please enter a valid email, phone number, or Telegram handle.',
        brief: 'Please share a brief description of your project.',
      },
      demoTitle: 'NEXVULT interactive showcase',
      demoSubtitle: 'Switch between concept previews: CRM, mobile app and online store.',
    },
  },
  uz: {
    nav: {
      home: 'Bosh sahifa',
      services: 'Xizmatlar',
      portfolio: 'Loyihalar',
      about: 'Biz haqimizda',
      process: 'Jarayon',
      faq: 'Savollar',
      contact: 'Aloqa',
      cta: 'Bog‘lanish',
    },
    hero: {
      kicker: 'Raqamli muhandislik studiyasi',
      titleLine1: 'Kelajakni bugun',
      titleLine2Accent: 'birga quramiz.',
      subtitle:
        'Biznesingiz o‘sishi va jarayonlarni avtomatlashtirish uchun zamonaviy veb-saytlar, mobil ilovalar va maxsus CRM tizimlarini ishlab chiqamiz.',
      primaryCta: 'Loyihani boshlash',
      secondaryCta: 'Interaktiv ko‘rinish',
    },
    servicesSection: {
      title: 'Biznes uchun',
      titleAccent: 'to‘liq IT yechimlar.',
      subtitle: 'G‘oyadan ishga tushirishgacha — bitta jamoada.',
      requestServiceCta: 'Shu xizmatni tanlash',
      items: [
        {
          id: 'web',
          title: 'Veb-sayt va platforma',
          shortDesc: 'Tezkor saytlar va SaaS portallar.',
          stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
          deliverables: ['Moslashuvchan interfeys', 'SEO va tez yuklanish', 'Boshqaruv paneli (CMS)'],
          icon: 'code',
        },
        {
          id: 'mobile',
          title: 'Mobil ilovalar',
          shortDesc: 'Silliq iOS va Android ilovalar.',
          stack: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
          deliverables: ['iOS va Android ilova', 'Oflayn ishlash, sinxronizatsiya', 'Marketlarga joylash'],
          icon: 'smartphone',
        },
        {
          id: 'crm',
          title: 'CRM va ERP tizimlar',
          shortDesc: 'Sotuv, ombor va mijozlarni avtomatlashtirish.',
          stack: ['PostgreSQL', 'TypeScript', 'GraphQL', 'Redis'],
          deliverables: ['Rollar va filial huquqlari', 'Avtomatik lidlarni taqsimlash va KPI', 'Telegram, IP-telefoniya ulanishi'],
          icon: 'database',
        },
        {
          id: 'design',
          title: 'UI/UX dizayn',
          shortDesc: 'Tushunarli interfeys va dizayn tizimi.',
          stack: ['Figma', 'Design Tokens', 'Motion', 'UX Audit'],
          deliverables: ['Foydalanuvchi yo‘li', 'Interaktiv Figma prototip', 'Qorong‘i va yorug‘ mavzu dizayn tizimi'],
          icon: 'palette',
        },
        {
          id: 'ecommerce',
          title: 'Onlayn do‘konlar',
          shortDesc: 'To‘lov va yetkazib berishli do‘konlar.',
          stack: ['Next.js', 'Payme / Click', 'PostgreSQL', 'Edge CDN'],
          deliverables: ['Katalog va tezkor qidiruv', 'Payme, Click, karta to‘lovi', 'Ombor va kuryer integratsiyasi'],
          icon: 'shopping-bag',
        },
        {
          id: 'custom',
          title: 'Maxsus dastur va AI',
          shortDesc: 'Maxsus dasturlar, API va AI botlar.',
          stack: ['Python', 'Go', 'Gemini AI', 'Docker'],
          deliverables: ['API integratsiyalar', 'AI hujjat yordamchilari', 'Monitoring va xavfsizlik'],
          icon: 'cpu',
        },
      ],
    },
    portfolioSection: {
      kicker: 'Konsept ishlar',
      title: 'Konsept loyihalar.',
      titleAccent: 'Namunaviy ishlar.',
      subtitle:
        'NEXVULT yangi jamoa. Bular veb, mobil va CRM yo‘nalishida nimalar yarata olishimizni ko‘rsatuvchi konsept va demo loyihalar.',
      viewAll: 'Loyihani boshlash',
      conceptBadge: 'Konsept ish',
      filtersLabel: 'Loyiha toifalari',
      filters: [
        { id: 'all', label: 'Barchasi' },
        { id: 'crm', label: 'CRM va SaaS' },
        { id: 'mobile', label: 'Mobil ilovalar' },
        { id: 'ecommerce', label: 'Onlayn do‘kon' },
      ],
      challengeLabel: 'Muammo',
      solutionLabel: 'Yechim',
      resultsLabel: 'Bu konsept nimani ko‘rsatadi',
      startSimilarCta: 'Shunga o‘xshash loyiha',
      items: [
        {
          id: 'fintech-crm',
          title: 'Synthesis Fintech va Moliya CRM',
          category: 'crm',
          categoryLabel: 'CRM va SaaS',
          impactMetric: 'Konsept · CRM dashboard',
          image: '/images/project_fintech_crm_1797249825403.jpg',
          summary:
            'Ko‘p valyutali moliyaviy jamoalar uchun real vaqt daromad tahlili va mijozlar portfelini boshqarish CRM konsepti.',
          challenge:
            'Menejerlar tarqoq jadvallarda ishlagani sabab hisobotlar kech chiqadi, muhim mijozlar e’tibordan chetda qoladi.',
          solution:
            'Jonli grafiklar, avtomatik risk baholash va rolga asoslangan bitim bosqichlariga ega yagona CRM.',
          stack: ['React', 'TypeScript', 'PostgreSQL', 'WebSockets'],
          results: ['Real vaqt hisobotlari', 'Rolga asoslangan kirish', 'Bitimlar bosqichlari'],
        },
        {
          id: 'nova-mobile',
          title: 'Nova Jamoaviy Nazorat Mobil Ilovasi',
          category: 'mobile',
          categoryLabel: 'Mobil ilova',
          impactMetric: 'Konsept · Mobil ilova',
          image: '/images/project_mobile_app_1797249825112.jpg',
          summary:
            'Oflayn rejim va jamoaviy odatlar nazoratiga ega iOS va Android mobil ilova konsepti.',
          challenge:
            'Ko‘p korporativ ilovalar sekin ishlaydi, foydalanuvchilar ularni tez tark etadi.',
          solution:
            'Silliq animatsiyalar, doiraviy ko‘rsatkichlar, jamoaviy check-in va aqlli bildirishnomalarga ega ilova.',
          stack: ['React Native', 'TypeScript', 'Firebase', 'Reanimated'],
          results: ['Oflayn ishlash va sinxronizatsiya', 'Silliq animatsiyalar', 'Aqlli bildirishnomalar'],
        },
        {
          id: 'onyx-commerce',
          title: 'Onyx Audio Onlayn Do‘kon Platformasi',
          category: 'ecommerce',
          categoryLabel: 'Onlayn do‘kon',
          impactMetric: 'Konsept · Onlayn do‘kon',
          image: '/images/project_ecommerce_platform_1797249825782.jpg',
          summary:
            'Audio texnika uchun tez yuklanadigan headless onlayn do‘kon konsepti.',
          challenge:
            'Og‘ir do‘kon shablonlari mobilda sekin ochiladi, xaridorlar to‘lov bosqichida chiqib ketadi.',
          solution:
            'Tez sahifa o‘tishlari, mahsulotlarni taqqoslash va bir bosishda to‘lovga ega vitrina.',
          stack: ['Next.js', 'Tailwind CSS', 'Stripe', 'Edge CDN'],
          results: ['Tez yuklanish', 'Mahsulotlarni taqqoslash', 'Oddiy to‘lov jarayoni'],
        },
        {
          id: 'logitrack-erp',
          title: 'LogiTrack Logistika va Buyurtma CRM',
          category: 'crm',
          categoryLabel: 'Korporativ ERP',
          impactMetric: 'Konsept · ERP tizim',
          image: '/images/project_enterprise_erp_1797249828525.jpg',
          summary:
            'Ishlab chiqarish, yetkazib berish va ombor KPI larini yagona boshqaruv markaziga birlashtiruvchi ERP konsepti.',
          challenge:
            'Dispetcherlar ishlab chiqarish bosqichi va kuryerlarni real vaqtda ko‘rmaydi.',
          solution:
            'Kanban oqimi, xaritada kuzatuv, avtomatik ogohlantirish va hisob-faktura chiqaruvchi panel.',
          stack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
          results: ['Xaritada jonli kuzatuv', 'Kanban buyurtma oqimi', 'Avtomatik hisob-faktura'],
        },
      ],
    },
    partnerSection: {
      kicker: 'Nega biz',
      title: 'Ishonchli',
      titleAccent: 'IT hamkor.',
      subtitle:
        'Dizayn, toza arxitektura va biznes mantiqini birlashtirib, qo‘llab-quvvatlash oson tizimlar quramiz.',
      cta: 'Bepul konsultatsiya',
      pillars: [
        {
          id: 'individual',
          title: 'Individual yondashuv',
          description: 'Har bir ma’lumotlar bazasi va interfeys sizning biznes jarayonlaringizga moslab noldan loyihalanadi.',
          layerLabel: '01 · Biznes tahlil va strategiya',
        },
        {
          id: 'modern',
          title: 'Zamonaviy texnologiyalar',
          description: 'React, TypeScript, bulutli infratuzilma va ishonchli ma’lumotlar bazasi.',
          layerLabel: '02 · Asosiy texnologiyalar',
        },
        {
          id: 'quality',
          title: 'Sifatga e’tibor',
          description: 'Har bir relizdan oldin avtomatik testlar, kod tekshiruvi va interfeys sifati nazorat qilinadi.',
          layerLabel: '03 · Sifat, xavfsizlik va tezlik',
        },
        {
          id: 'support',
          title: 'Qo‘llab-quvvatlash',
          description: 'Topshirilgandan keyin ham yangilanishlar va kengaytirishda yoningizda bo‘lamiz.',
          layerLabel: '04 · Ishga tushirgandan keyin',
        },
      ],
    },
    processSection: {
      kicker: 'Ish jarayoni',
      title: 'G‘oyadan tayyor mahsulotgacha 4 qadam',
      subtitle: 'Muntazam hisobotlar, shaffof bosqichlar va manba kodiga to‘liq egalik.',
      steps: [
        {
          num: '01',
          title: 'Tahlil va reja',
          description: 'Biznes muammolari, foydalanuvchi rollari va texnik talablarni aniq arxitektura rejasiga aylantiramiz.',
        },
        {
          num: '02',
          title: 'UI/UX Prototip',
          description: 'Kod yozishdan oldin Figma’da interaktiv dizayn va qulay interfeysni tasdiqlab olamiz.',
        },
        {
          num: '03',
          title: 'Dasturlash',
          description: 'Tayyor ishchi modullarni bosqichma-bosqich ko‘rsatib, veb, mobil yoki CRM tizimni bosqichma-bosqich quramiz.',
        },
        {
          num: '04',
          title: 'Ishga tushirish',
          description: 'Serverga xavfsiz joylash, jamoangizni o‘qitish va ishga tushgandan keyin qo‘llab-quvvatlash (shartlar shartnomada).',
        },
      ],
    },
    footer: {
      tagline: 'Aqlli kelajak uchun zamonaviy raqamli yechimlar.',
      copyright: '© 2026 NEXVULT. Barcha huquqlar himoyalangan.',
      privacy: 'Maxfiylik siyosati',
      terms: 'Foydalanish shartlari',
      themeLabel: 'Mavzu',
      darkLabel: 'Qorong‘i',
      lightLabel: 'Yorug‘',
      homeLabel: 'NEXVULT bosh sahifa',
      navLabel: 'Pastki navigatsiya',
      langLabel: 'Til',
    },
    modal: {
      projectTitle: 'NEXVULT bilan loyihani boshlang',
      projectSubtitle: 'Maqsadlaringizni yozing — jamoamiz hajm va byudjet rejasini tayyorlaydi.',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Azizbek Karimov',
      contactLabel: 'Telefon, Telegram yoki Email',
      contactPlaceholder: '+998 90 123 45 67 yoki @username',
      serviceLabel: 'Loyiha turi',
      budgetLabel: 'Taxminiy hajm',
      budgets: ['MVP / Landing ($2k–$5k)', 'Veb / mobil ilova ($5k–$15k)', 'Maxsus CRM / ERP ($15k+)', 'Maslahat kerak'],
      briefLabel: 'Loyiha tavsifi',
      briefPlaceholder: 'Biznesingizga nima kerak — sayt, mobil ilova, CRM yoki integratsiyalar haqida yozing...',
      submit: 'So‘rov yuborish',
      cancel: 'Bekor qilish',
      successTitle: 'So‘rovingiz qabul qilindi',
      successBody: 'Rahmat! Jamoamiz so‘rovingizni ko‘rib chiqib, tez orada siz bilan bog‘lanadi.',
      doneButton: 'Saytga qaytish',
      errors: {
        name: 'Iltimos, ismingizni kiriting (kamida 2 ta harf).',
        contact: 'Iltimos, aloqa uchun telefon, Telegram yoki email kiriting.',
        brief: 'Iltimos, loyiha haqida qisqacha ma’lumot yozing.',
      },
      demoTitle: 'NEXVULT interaktiv ko‘rinishi',
      demoSubtitle: 'CRM, mobil ilova va onlayn do‘kon konsept namunalarini ko‘ring.',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      services: 'Услуги',
      portfolio: 'Проекты',
      about: 'О нас',
      process: 'Процесс',
      faq: 'Вопросы',
      contact: 'Контакты',
      cta: 'Связаться',
    },
    hero: {
      kicker: 'Студия цифровой инженерии',
      titleLine1: 'Строим будущее',
      titleLine2Accent: 'вместе уже сегодня.',
      subtitle:
        'Разрабатываем современные сайты, мобильные приложения и индивидуальные CRM-системы, чтобы ваш бизнес рос, а процессы работали автоматически.',
      primaryCta: 'Начать проект',
      secondaryCta: 'Интерактивный обзор',
    },
    servicesSection: {
      title: 'Полный спектр IT-решений',
      titleAccent: 'для вашего бизнеса.',
      subtitle: 'От идеи до запуска — в одной команде.',
      requestServiceCta: 'Выбрать эту услугу',
      items: [
        {
          id: 'web',
          title: 'Веб-сайты и платформы',
          shortDesc: 'Быстрые сайты и SaaS-порталы.',
          stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
          deliverables: ['Адаптивный интерфейс', 'SEO и быстрая загрузка', 'Панель управления (CMS)'],
          icon: 'code',
        },
        {
          id: 'mobile',
          title: 'Мобильные приложения',
          shortDesc: 'Плавные приложения для iOS и Android.',
          stack: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
          deliverables: ['Приложения для iOS и Android', 'Офлайн-режим и синхронизация', 'Публикация в магазинах'],
          icon: 'smartphone',
        },
        {
          id: 'crm',
          title: 'CRM и ERP-системы',
          shortDesc: 'Автоматизация продаж, склада и работы с клиентами.',
          stack: ['PostgreSQL', 'TypeScript', 'GraphQL', 'Redis'],
          deliverables: ['Роли и права по филиалам', 'Автораспределение лидов и KPI', 'Интеграция с Telegram и IP-телефонией'],
          icon: 'database',
        },
        {
          id: 'design',
          title: 'UI/UX-дизайн',
          shortDesc: 'Понятные интерфейсы и дизайн-системы.',
          stack: ['Figma', 'Design Tokens', 'Motion', 'UX Audit'],
          deliverables: ['Пользовательские сценарии', 'Интерактивный прототип в Figma', 'Дизайн-система для тёмной и светлой тем'],
          icon: 'palette',
        },
        {
          id: 'ecommerce',
          title: 'Интернет-магазины',
          shortDesc: 'Магазины с оплатой и доставкой.',
          stack: ['Next.js', 'Payme / Click', 'PostgreSQL', 'Edge CDN'],
          deliverables: ['Каталог и быстрый поиск', 'Payme, Click и оплата картой', 'Интеграция со складом и курьерами'],
          icon: 'shopping-bag',
        },
        {
          id: 'custom',
          title: 'Индивидуальное ПО и AI',
          shortDesc: 'Специальные программы, API и AI-боты.',
          stack: ['Python', 'Go', 'Gemini AI', 'Docker'],
          deliverables: ['API-интеграции', 'AI-помощники для документов', 'Мониторинг и безопасность'],
          icon: 'cpu',
        },
      ],
    },
    portfolioSection: {
      kicker: 'Концептуальные работы',
      title: 'Концептуальные проекты.',
      titleAccent: 'Примеры работ.',
      subtitle:
        'NEXVULT — новая команда. Это концептуальные и демонстрационные проекты, которые показывают, что мы можем создать в направлениях веб, мобильных приложений и CRM.',
      viewAll: 'Начать проект',
      conceptBadge: 'Концепт',
      filtersLabel: 'Категории проектов',
      filters: [
        { id: 'all', label: 'Все работы' },
        { id: 'crm', label: 'CRM и SaaS' },
        { id: 'mobile', label: 'Мобильные приложения' },
        { id: 'ecommerce', label: 'Интернет-магазины' },
      ],
      challengeLabel: 'Задача',
      solutionLabel: 'Решение',
      resultsLabel: 'Что показывает этот концепт',
      startSimilarCta: 'Заказать похожий проект',
      items: [
        {
          id: 'fintech-crm',
          title: 'Synthesis Fintech и финансовая CRM',
          category: 'crm',
          categoryLabel: 'CRM и SaaS',
          impactMetric: 'Концепт · CRM-дашборд',
          image: '/images/project_fintech_crm_1797249825403.jpg',
          summary:
            'Концепт CRM для аналитики доходов в реальном времени и управления клиентским портфелем в мультивалютных финансовых командах.',
          challenge:
            'Менеджеры работают в разрозненных таблицах, поэтому отчёты приходят поздно, а важные клиенты остаются без внимания.',
          solution:
            'Единая CRM с живыми графиками, автоматической оценкой рисков и этапами сделок с учётом ролей.',
          stack: ['React', 'TypeScript', 'PostgreSQL', 'WebSockets'],
          results: ['Отчёты в реальном времени', 'Доступ по ролям', 'Этапы сделок'],
        },
        {
          id: 'nova-mobile',
          title: 'Nova — мобильное приложение для командного контроля',
          category: 'mobile',
          categoryLabel: 'Мобильное приложение',
          impactMetric: 'Концепт · Мобильное приложение',
          image: '/images/project_mobile_app_1797249825112.jpg',
          summary:
            'Концепт мобильного приложения для iOS и Android с офлайн-режимом и отслеживанием командных привычек.',
          challenge:
            'Многие корпоративные приложения работают медленно, и пользователи быстро перестают ими пользоваться.',
          solution:
            'Приложение с плавными анимациями, круговыми индикаторами прогресса, командными чек-инами и умными уведомлениями.',
          stack: ['React Native', 'TypeScript', 'Firebase', 'Reanimated'],
          results: ['Офлайн-режим и синхронизация', 'Плавные анимации', 'Умные уведомления'],
        },
        {
          id: 'onyx-commerce',
          title: 'Onyx Audio — платформа интернет-магазина',
          category: 'ecommerce',
          categoryLabel: 'Интернет-магазин',
          impactMetric: 'Концепт · Интернет-магазин',
          image: '/images/project_ecommerce_platform_1797249825782.jpg',
          summary:
            'Концепт быстрого headless-интернет-магазина аудиотехники.',
          challenge:
            'Тяжёлые шаблоны магазинов медленно открываются на мобильных, и покупатели уходят на этапе оплаты.',
          solution:
            'Витрина с быстрыми переходами между страницами, сравнением товаров и оплатой в один шаг.',
          stack: ['Next.js', 'Tailwind CSS', 'Stripe', 'Edge CDN'],
          results: ['Быстрая загрузка', 'Сравнение товаров', 'Простое оформление заказа'],
        },
        {
          id: 'logitrack-erp',
          title: 'LogiTrack — CRM для логистики и заказов',
          category: 'crm',
          categoryLabel: 'Корпоративная ERP',
          impactMetric: 'Концепт · ERP-система',
          image: '/images/project_enterprise_erp_1797249828525.jpg',
          summary:
            'Концепт ERP, объединяющей производство, доставку и складские KPI в едином центре управления.',
          challenge:
            'Диспетчеры не видят в реальном времени этапы производства и положение курьеров.',
          solution:
            'Панель с Kanban-потоком, отслеживанием на карте, автоматическими уведомлениями и выставлением счетов.',
          stack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
          results: ['Отслеживание на карте в реальном времени', 'Kanban-поток заказов', 'Автоматические счета'],
        },
      ],
    },
    partnerSection: {
      kicker: 'Почему мы',
      title: 'Надёжный',
      titleAccent: 'IT-партнёр.',
      subtitle:
        'Сочетаем дизайн, чистую архитектуру и бизнес-логику, чтобы создавать системы, которые легко поддерживать.',
      cta: 'Бесплатная консультация',
      pillars: [
        {
          id: 'individual',
          title: 'Индивидуальный подход',
          description: 'Каждая база данных и интерфейс проектируются с нуля под ваши бизнес-процессы.',
          layerLabel: '01 · Бизнес-анализ и стратегия',
        },
        {
          id: 'modern',
          title: 'Современные технологии',
          description: 'React, TypeScript, облачная инфраструктура и надёжные базы данных.',
          layerLabel: '02 · Основной стек',
        },
        {
          id: 'quality',
          title: 'Внимание к качеству',
          description: 'Перед каждым релизом проверяем автоматические тесты, код и качество интерфейса.',
          layerLabel: '03 · Качество, безопасность и скорость',
        },
        {
          id: 'support',
          title: 'Поддержка',
          description: 'После сдачи проекта остаёмся рядом: обновления и развитие системы.',
          layerLabel: '04 · После запуска',
        },
      ],
    },
    processSection: {
      kicker: 'Как мы работаем',
      title: 'От идеи до готового продукта за 4 шага',
      subtitle: 'Регулярные отчёты, прозрачные этапы и полное право на исходный код.',
      steps: [
        {
          num: '01',
          title: 'Анализ и план',
          description: 'Превращаем бизнес-задачи, роли пользователей и технические требования в понятный план архитектуры.',
        },
        {
          num: '02',
          title: 'UI/UX-прототип',
          description: 'До написания кода согласовываем с вами интерактивный дизайн в Figma и удобный интерфейс.',
        },
        {
          num: '03',
          title: 'Разработка',
          description: 'Поэтапно показываем рабочие модули и шаг за шагом создаём веб-, мобильную или CRM-систему.',
        },
        {
          num: '04',
          title: 'Запуск',
          description: 'Безопасное размещение на сервере, обучение вашей команды и поддержка после запуска (условия — в договоре).',
        },
      ],
    },
    footer: {
      tagline: 'Современные цифровые решения для умного будущего.',
      copyright: '© 2026 NEXVULT. Все права защищены.',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
      themeLabel: 'Тема',
      darkLabel: 'Тёмная',
      lightLabel: 'Светлая',
      homeLabel: 'NEXVULT, главная',
      navLabel: 'Навигация в подвале',
      langLabel: 'Язык',
    },
    modal: {
      projectTitle: 'Начните проект с NEXVULT',
      projectSubtitle: 'Расскажите о своих целях — наша команда подготовит оценку объёма и бюджета.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Азизбек Каримов',
      contactLabel: 'Телефон, Telegram или email',
      contactPlaceholder: '+998 90 123 45 67 или @username',
      serviceLabel: 'Тип проекта',
      budgetLabel: 'Примерный объём',
      budgets: ['MVP / Лендинг ($2k–$5k)', 'Веб / мобильное приложение ($5k–$15k)', 'Индивидуальная CRM / ERP ($15k+)', 'Нужна консультация'],
      briefLabel: 'Описание проекта',
      briefPlaceholder: 'Расскажите, что нужно вашему бизнесу: сайт, мобильное приложение, CRM или интеграции...',
      submit: 'Отправить заявку',
      cancel: 'Отмена',
      successTitle: 'Заявка принята',
      successBody: 'Спасибо! Наша команда изучит вашу заявку и свяжется с вами.',
      doneButton: 'Вернуться на сайт',
      errors: {
        name: 'Пожалуйста, введите имя (не менее 2 символов).',
        contact: 'Пожалуйста, укажите телефон, Telegram или email для связи.',
        brief: 'Пожалуйста, коротко опишите ваш проект.',
      },
      demoTitle: 'Интерактивный обзор NEXVULT',
      demoSubtitle: 'Посмотрите концептуальные примеры: CRM, мобильное приложение и интернет-магазин.',
    },
  },
};

/**
 * Jamoa aloqa ma'lumotlari — shu yerni to'ldiring.
 * Bo'sh qoldirilgan havolalar saytda ko'rsatilmaydi.
 */
export const SITE_CONTACT = {
  email: '', // masalan: 'hello@nexvult.uz'
  telegram: '', // masalan: 'https://t.me/nexvult'
  instagram: '', // masalan: 'https://instagram.com/nexvult'
  github: '', // masalan: 'https://github.com/nexvult'
  linkedin: '',
};
