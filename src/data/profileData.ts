export interface ProjectSlide {
  desktopSrc?: string;
  desktopAlt?: string;
  mobileSrc?: string;
  mobileAlt?: string;
  title: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  shortName: string;
  fullName: string;
  roleScope: string;
  tagline: string;
  period: string;
  status: 'live' | 'wip' | 'archived';
  statusLabel: string;
  statusNote: string;
  liveUrl?: string;
  liveLabel?: string;
  summary: string;
  stack: string[];
  thumbnail: string;
  slides: ProjectSlide[];
}

export interface WorkItem {
  role: string;
  employmentType: string;
  company: string;
  companyLogo: string;
  companyLinkedinUrl?: string;
  period: string;
  highlights: string[];
  tech: string[];
}

export interface OrganizationActivity {
  name: string;
  period: string;
  role: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issuerLinkedinUrl: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CliLine {
  type: 'kv' | 'blank' | 'text';
  key?: string;
  value?: string;
}

export const PROFILE = {
  promptUser: 'khalid@bekasi',
  promptCommand: 'whoami',
  fullName: 'Khalid Muhammad',
  headline: 'Software Engineer',
  location: 'Bekasi, West Java, Indonesia',
  bio: 'Software engineer with 7+ years of experience contributing to backend APIs, web applications, and NLP/ML services across e-commerce and edtech teams, alongside building independent full-stack web projects.',
  email: 'khalidmuhammad1100@gmail.com',
  links: {
    github: 'https://github.com/khalidm31415',
    linkedin: 'https://www.linkedin.com/in/khalid-muhammad-284263141/',
    hackerrank: 'https://www.hackerrank.com/khalidm31415',
  },
};

export const WHOAMI_STDOUT: CliLine[] = [
  { type: 'kv', key: 'name', value: 'Khalid Muhammad' },
  { type: 'kv', key: 'role', value: 'Software Engineer' },
  { type: 'kv', key: 'location', value: 'Bekasi, West Java, Indonesia' },
  { type: 'kv', key: 'education', value: 'Mathematics (S.Si), Universitas Indonesia' },
  {
    type: 'kv',
    key: 'interest',
    value: "Mobile/web dev, research computing, teaching, math, Ulumul Qur'an",
  },
  { type: 'blank' },
  {
    type: 'text',
    value: 'Software engineer with 7+ years of experience contributing to backend APIs,',
  },
  {
    type: 'text',
    value: 'web applications, and NLP services across product teams, alongside building',
  },
  {
    type: 'text',
    value: 'independent web projects.',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'iqf-donation-v2',
    shortName: 'IQF Donation v2',
    fullName: 'IQF Donation Platform v2',
    roleScope: 'Full-stack',
    tagline: 'Story-driven multi-campaign donation web app with Go + Chi & React',
    period: 'Dec 2026 – Present',
    status: 'live',
    statusLabel: 'Live',
    statusNote: 'Production platform serving Indonesia Quran Foundation campaigns.',
    liveUrl: 'https://dukung.iqf.or.id',
    liveLabel: 'dukung.iqf.or.id',
    summary:
      'Story-driven multi-campaign donation platform built with a Go + Chi backend (explicit pgx SQL, no ORM) and Vite + React + TypeScript, paired with an isolated admin portal, Caddy auto-HTTPS, and self-hosted monitoring (Beszel, Dozzle, Uptime Kuma).',
    stack: [
      'Go',
      'Chi',
      'pgx',
      'PostgreSQL 16',
      'React',
      'TypeScript',
      'Vite',
      'Midtrans Core API',
      'Docker',
      'Caddy',
      'Uptime Kuma',
    ],
    thumbnail: '/projects/v2-story-feed.png',
    slides: [
      {
        desktopSrc: '/projects/v2-story-feed.png',
        desktopAlt: 'IQF Donation v2 desktop multi-campaign story feed',
        mobileSrc: '/projects/v2-mobile-story.png',
        mobileAlt: 'IQF Donation v2 mobile story feed',
        title: 'Multi-Campaign Story Feed & Allocation',
        description:
          'Horizontal campaign tray with unwatched story indicators, real-photo story slides, interactive Arabic/Indonesian du’a reactions, and transparent operational fund-usage breakdown across desktop and mobile.',
      },
      {
        desktopSrc: '/projects/v2-donation-sheet.png',
        desktopAlt: 'IQF Donation v2 desktop guest-first Midtrans checkout modal',
        mobileSrc: '/projects/v2-mobile-checkout.png',
        mobileAlt: 'IQF Donation v2 mobile checkout bottom sheet',
        title: 'Guest-First QRIS & GoPay Checkout',
        description:
          'Zero-account Midtrans Core API donation sheet supporting preset or custom IDR amounts, QRIS and mobile GoPay app deeplinks, optional Hamba Allah anonymity, and personal prayer.',
      },
      {
        desktopSrc: '/projects/v2-payment-success.png',
        desktopAlt: 'IQF Donation v2 desktop verified payment success page',
        mobileSrc: '/projects/v2-mobile-success.png',
        mobileAlt: 'IQF Donation v2 mobile verified payment success page',
        title: 'Payment Success & Verified Receipt',
        description:
          'Real-time payment confirmation screen updated automatically via SHA-512 verified Midtrans webhooks and live status polling.',
      },
      {
        desktopSrc: '/projects/v2-payment-failed.png',
        desktopAlt: 'IQF Donation v2 desktop failed payment status page',
        mobileSrc: '/projects/v2-mobile-failed.png',
        mobileAlt: 'IQF Donation v2 mobile failed payment status page',
        title: 'Payment Failed / Cancelled Recovery',
        description:
          'Clear failed-transaction status view reassuring donors that no funds were debited and offering a single-tap retry flow.',
      },
      {
        desktopSrc: '/projects/v2-ayah-quiz.png',
        desktopAlt: 'IQF Donation v2 desktop Sambung Ayat RTL Arabic quiz',
        mobileSrc: '/projects/v2-mobile-quiz.png',
        mobileAlt: 'IQF Donation v2 mobile Sambung Ayat RTL Arabic quiz',
        title: 'Sambung Ayat Interactive Quiz',
        description:
          'Dedicated RTL Arabic (Amiri) Qur’an verse-completion quiz route with shuffled question banks, instant feedback, and an end-of-session donation invitation.',
      },
    ],
  },
  {
    id: 'iqf-donation-v1',
    shortName: 'IQF Donation v1',
    fullName: 'IQF Web Donation & API v1',
    roleScope: 'Full-stack',
    tagline: 'First-generation Next.js & Go Fiber donation platform (retired)',
    period: 'Aug 2021 – Jul 2024',
    status: 'archived',
    statusLabel: 'Shut Down',
    statusNote:
      'Original production site (donasi.iqf.or.id) has been shut down and superseded by v2. Includes both iqf_web_donation_v1 and iqf_api_v1.',
    summary:
      'First-generation donation web app and REST API serving Indonesia Quran Foundation fundraising for three years. Combined a Next.js + React-Bootstrap frontend with a Go + Fiber + GORM backend, Midtrans QRIS/GoPay checkout, Google Sheets transaction logging, Telegram error alerts, and Prometheus/Grafana/Loki VPS monitoring.',
    stack: [
      'Go',
      'Fiber',
      'GORM',
      'PostgreSQL',
      'Next.js',
      'React-Bootstrap',
      'Midtrans API',
      'Google Sheets API',
      'Telegram Bot API',
      'Docker',
      'Nginx',
      'Prometheus',
      'Grafana',
    ],
    thumbnail: '/projects/v1-campaigns.png',
    slides: [
      {
        desktopSrc: '/projects/v1-campaigns.png',
        desktopAlt: 'IQF Donation v1 desktop active campaign catalog',
        mobileSrc: '/projects/v1-mobile-home.png',
        mobileAlt: 'IQF Donation v1 mobile campaign catalog',
        title: 'Active Campaign Catalog',
        description:
          'Public landing page listing active IQF fundraising programs served by iqf_api_v1 with direct routing to one-time (open) or recurring (routine) donor flows.',
      },
      {
        desktopSrc: '/projects/v1-open-donation.png',
        desktopAlt: 'IQF Donation v1 desktop open one-time donation form',
        mobileSrc: '/projects/v1-mobile-donate.png',
        mobileAlt: 'IQF Donation v1 mobile open donation form',
        title: 'Open Donation Checkout Flow',
        description:
          'One-time campaign donation form with nominal Rupiah presets, GoPay/QRIS payment selection, +62 phone input, and optional donor prayer.',
      },
      {
        desktopSrc: '/projects/v1-routine-donation.png',
        desktopAlt: 'IQF Donation v1 desktop routine recurring donor form',
        mobileSrc: '/projects/v1-mobile-routine.png',
        mobileAlt: 'IQF Donation v1 mobile routine recurring donor form',
        title: 'Routine Donor Contribution Page',
        description:
          'Dedicated recurring donor flow matching registered campaign supporters by phone number, backed by Google Sheets logging and Telegram alerts.',
      },
      {
        desktopSrc: '/projects/v1-payment-success.png',
        desktopAlt: 'IQF Donation v1 desktop payment success confirmation',
        mobileSrc: '/projects/v1-mobile-success.png',
        mobileAlt: 'IQF Donation v1 mobile payment success confirmation',
        title: 'Payment Success Confirmation',
        description:
          'Post-settlement confirmation card verifying completed Midtrans payment and recording the contribution to PostgreSQL and Google Sheets.',
      },
      {
        desktopSrc: '/projects/v1-payment-expired.png',
        desktopAlt: 'IQF Donation v1 desktop payment expired and retry page',
        mobileSrc: '/projects/v1-mobile-expired.png',
        mobileAlt: 'IQF Donation v1 mobile payment expired and retry page',
        title: 'Expired / Uncompleted Payment Recovery',
        description:
          'Expired payment window view allowing donors to retry their campaign contribution in one click or reach customer support via WhatsApp.',
      },
    ],
  },
  {
    id: 'karsa-campus-os',
    shortName: 'Karsa Campus OS',
    fullName: 'Karsa — Academic Information System (SIAKAD)',
    roleScope: 'Full-stack',
    tagline: 'University academic information system (in development)',
    period: '2026 – Present',
    status: 'wip',
    statusLabel: 'In Development',
    statusNote:
      'Active work in progress — core multi-role academic workflows and responsive dashboards implemented.',
    summary:
      'Campus academic information system (SIAKAD) for higher-education institutions covering KRS course registration, 6-digit classroom OTP attendance, role-based portals (Student, Lecturer, Admin/BAAK, Cashier, Admissions), tuition payment gateway reconciliation, and FIDO2/WebAuthn Passkey sign-in.',
    stack: [
      'Go',
      'Chi',
      'MySQL 8',
      'WebAuthn / Passkeys',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'OpenTelemetry',
      'Prometheus',
    ],
    thumbnail: '/projects/karsa-student-home.png',
    slides: [
      {
        desktopSrc: '/projects/karsa-student-home.png',
        desktopAlt: 'Karsa Campus OS desktop student academic overview dashboard',
        mobileSrc: '/projects/karsa-mobile-student.png',
        mobileAlt: 'Karsa Campus OS mobile student dashboard',
        title: 'Student Academic Portal',
        description:
          'Student workspace tracking weekly semester progress, midterm/final exam countdowns, KRS approval and tuition clearance status, and upcoming classes.',
      },
      {
        desktopSrc: '/projects/karsa-admin-schedule.png',
        desktopAlt: 'Karsa Campus OS desktop administrator class schedule management',
        mobileSrc: '/projects/karsa-mobile-schedule.png',
        mobileAlt: 'Karsa Campus OS mobile administrator class schedule management',
        title: 'Course Scheduling & Section Matrix',
        description:
          'Administrator view managing 200+ active class sections across regular and block tracks with time-slot matrix, per-course grouping, and multi-criteria filtering.',
      },
      {
        desktopSrc: '/projects/karsa-student-khs.png',
        desktopAlt: 'Karsa Campus OS desktop study results KHS and transcript view',
        mobileSrc: '/projects/karsa-mobile-khs.png',
        mobileAlt: 'Karsa Campus OS mobile study results KHS and transcript view',
        title: 'Study Results (KHS) & Transcripts',
        description:
          'Academic transcript and per-semester grade ledger calculating cumulative credits (SKS) and GPA, integrated with lecturer evaluation (EDOM) gating and PDF export.',
      },
      {
        desktopSrc: '/projects/karsa-login.png',
        desktopAlt: 'Karsa Campus OS desktop sign-in portal with Passkey authentication',
        mobileSrc: '/projects/karsa-mobile-login.png',
        mobileAlt: 'Karsa Campus OS mobile Passkey sign-in screen',
        title: 'Unified Portal & Passkey Sign-In',
        description:
          'Role-aware campus sign-in supporting Argon2id credentials, FIDO2/WebAuthn biometric Passkeys, HttpOnly refresh-token rotation, and new-student admissions (PMB) access.',
      },
    ],
  },
  {
    id: 'pahamify',
    shortName: 'Pahamify',
    fullName: 'Pahamify — Backend Features',
    roleScope: 'Backend only',
    tagline:
      'Backend services powering onboarding missions (MKP) and UTBK study recommendations (Pegasus).',
    period: 'Jul 2021 – Jun 2022',
    status: 'wip',
    statusLabel: 'Backend only',
    statusNote:
      'Backend contribution only — I built the backend microservices and APIs powering these features; the mobile app UI was built by the Pahamify mobile team.',
    summary:
      'Contributed as a Backend Engineer at Pahamify, building GraphQL/REST services for gamified onboarding missions (Masa Kenalan Pahamify / MKP) and cross-microservice data aggregation for Pegasus, a curated university entrance exam (UTBK/SBMPTN) study recommendation feature for 12th graders.',
    stack: [
      'Go',
      'Echo',
      'GORM',
      'Node.js',
      'Express',
      'Sequelize',
      'GraphQL',
      'MySQL',
      'Redis',
      'Kafka',
      'Firebase API',
    ],
    thumbnail: '/projects/pahamify-thumb.png',
    slides: [
      {
        mobileSrc: '/projects/pahamify-mkp.jpg',
        mobileAlt: 'Pahamify Masa Kenalan Pahamify onboarding missions screen',
        title: 'MKP — Onboarding Missions (Masa Kenalan Pahamify)',
        description:
          'Gamified onboarding checklist awarding Diamonds and Free Trials as new students complete profile setup, quizzes, and chapters — powered by the Mission microservice I worked on (backend only).',
      },
      {
        mobileSrc: '/projects/pahamify-pegasus-recs.png',
        mobileAlt: 'Pahamify Pegasus weekly UTBK subject recommendations screen',
        title: 'Pegasus — Weekly Subject Recommendations',
        description:
          'Curated weekly TKA & TPS study recommendations (Biologi, Matematika Saintek, Fisika, Kimia) helping 12th graders prepare for UTBK/SBMPTN — backed by cross-microservice recommendation aggregation APIs (backend only).',
      },
      {
        mobileSrc: '/projects/pahamify-pegasus-progress.png',
        mobileAlt: 'Pahamify Pegasus target major readiness and progress screen',
        title: 'Pegasus — Target Major Readiness (Progress Kamu)',
        description:
          'Displays readiness score (Tingkat Kesiapan), weekly progress targets, target university major passing grade, and Try Out score trends fed by the backend learning analytics services.',
      },
      {
        mobileSrc: '/projects/pahamify-pegasus-result.png',
        mobileAlt: 'Pahamify Pegasus chapter practice score and mastery result screen',
        title: 'Pegasus — Chapter Practice & Mastery Result',
        description:
          'Post-practice result summary showing score, mastery gain (+22%), and question review — updating the student’s mastery state used for subsequent Pegasus recommendations.',
      },
      {
        mobileSrc: '/projects/pahamify-splash.png',
        mobileAlt: 'Pahamify mobile app splash screen',
        title: 'Pahamify Mobile App',
        description:
          'Pahamify EdTech mobile app where MKP and Pegasus were shipped. Note: my role was strictly on the backend services; the mobile client was built by the mobile engineering team.',
      },
    ],
  },
];

export const WORK_EXPERIENCE: WorkItem[] = [
  {
    role: 'Full Stack Engineer',
    employmentType: 'Volunteer',
    company: 'Indonesia Quran Foundation (IQF)',
    companyLogo: '/companies/iqf.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/14417414/',
    period: 'Nov 2026 – Present',
    highlights: [
      'Built the v2 multi-campaign story donation platform (dukung.iqf.or.id) with interactive verse-quiz flows and Midtrans Core API payments.',
      'Provisioned Ubuntu VPS deployments (Docker, Caddy) and set up server monitoring (Grafana, Prometheus, Loki, Beszel, Dozzle, Uptime Kuma).',
    ],
    tech: [
      'Go',
      'Chi',
      'pgx',
      'PostgreSQL',
      'Midtrans API',
      'React',
      'TypeScript',
      'Ubuntu',
      'Docker',
      'Caddy',
      'Grafana',
      'Prometheus',
      'Loki',
      'Uptime Kuma',
    ],
  },
  {
    role: 'Backend Engineer',
    employmentType: 'Full-time',
    company: 'ZALORA Group',
    companyLogo: '/companies/zalora.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/3126598/',
    period: 'Oct 2023 – Sep 2026',
    highlights: [
      'Worked in the Customer Growth Team (3 backend, 3 mobile, 2 frontend, 2 QA, 1 PM, 1 EM), reporting to the Engineering Manager.',
      'Developed APIs for product statistics (sales & view counts), price-drop tracking, targeted promotions, and product recommendations.',
      'Implemented phone OTP verification, password restoration, and email/push notification integrations.',
      'Hackathon finalist for integrating the ZALORA App with a virtual try-on feature.',
    ],
    tech: [
      'Go',
      'Beego',
      'go-chi',
      'Thrift',
      'Protobuf',
      'MySQL',
      'sqlx',
      'Twilio Verify API',
      'Twilio Segment API',
      'MoEngage API',
      'PHP',
    ],
  },
  {
    role: 'Backend Engineer',
    employmentType: 'Full-time',
    company: 'Tokopedia',
    companyLogo: '/companies/tokopedia.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/1344581/',
    period: 'Aug 2022 – Nov 2022',
    highlights: [
      'Worked in the E-Pharmacy Team (5 backend engineers and 1 PM), reporting to the lead backend engineer.',
      'Developed gRPC and GraphQL APIs for grouping ethical drug products and displaying prescription status on the checkout page.',
    ],
    tech: ['Go', 'gRPC', 'GraphQL', 'sqlx', 'PostgreSQL', 'Redis'],
  },
  {
    role: 'Full Stack Engineer',
    employmentType: 'Volunteer',
    company: 'Indonesia Quran Foundation (IQF)',
    companyLogo: '/companies/iqf.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/14417414/',
    period: 'Aug 2021 – Jul 2024',
    highlights: [
      'Sole software engineer on the v1 donation platform (donasi.iqf.or.id, launched Feb 2022), collaborating with 1 PM, 1 data engineer, and 1 UI designer.',
      'Automated donation payment verification and campaign tracking previously handled manually by the fundraising team.',
    ],
    tech: [
      'Go',
      'Fiber',
      'GORM',
      'PostgreSQL',
      'Midtrans API',
      'Next.js',
      'React-Bootstrap',
      'Ubuntu',
      'Docker',
      'Nginx',
    ],
  },
  {
    role: 'Backend Engineer',
    employmentType: 'Full-time',
    company: 'Pahamify',
    companyLogo: '/companies/pahamify.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/14487189/',
    period: 'Jul 2021 – Jun 2022',
    highlights: [
      'Worked on the Internal Tools Team (1 backend, 1 frontend, 1 mobile, 1 PM, 1 QA), reporting directly to the lead backend engineer.',
      'Built GraphQL and REST services for learning gamification rewards and cross-microservice learning recommendation data aggregation.',
      'Delivered subscription package sales CRUD dashboards, payment-gateway email notification triggers, and a mobile app deeplink dashboard integrated with Firebase API.',
    ],
    tech: [
      'Go',
      'Echo',
      'GORM',
      'Node.js',
      'Express',
      'Sequelize',
      'GraphQL',
      'MySQL',
      'Redis',
      'Kafka',
      'Firebase API',
    ],
  },
  {
    role: 'AI Engineer',
    employmentType: 'Full-time',
    company: 'Bahasa.ai',
    companyLogo: '/companies/bahasa.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/13626176/',
    period: 'Sep 2018 – Jan 2021',
    highlights: [
      'Worked in the AI Engineering team reporting directly to the Chief of AI, and stepped in as a software engineer for several projects.',
      'Developed unit-tested Python APIs and libraries for text preprocessing, classification, and question answering, integrated across services via HTTP and message brokers.',
      'Built client chatbots integrated with external APIs, and ran sentiment analysis on tweets and group chats with Metabase reporting dashboards.',
    ],
    tech: [
      'Python',
      'Flask',
      'Transformers',
      'Scikit-learn',
      'Pydantic',
      'Pytest',
      'TypeScript',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Kafka',
      'Elasticsearch',
      'Metabase',
    ],
  },
  {
    role: 'Intro to Real Analysis Tutor',
    employmentType: 'Part-time',
    company: 'LPEM FEB, Universitas Indonesia',
    companyLogo: '/companies/ui.png',
    companyLinkedinUrl: 'https://www.linkedin.com/school/1111713/',
    period: 'Oct 2018 – May 2019',
    highlights: [
      'Taught Introductory Real Analysis for a group of economic researchers at LPEM FEUI.',
      'Covered mathematical logic, set theory, mathematical induction, and algebraic properties of real numbers.',
    ],
    tech: ['Real Analysis', 'Mathematical Logic', 'Set Theory'],
  },
  {
    role: 'Intern',
    employmentType: 'Internship',
    company: 'Bahasa.ai',
    companyLogo: '/companies/bahasa.png',
    companyLinkedinUrl: 'https://www.linkedin.com/company/13626176/',
    period: 'Aug 2017 – Mar 2018',
    highlights: [
      'Scraped news articles, blogs, and social media posts, cleaned the dataset, and trained a custom word-embedding model.',
      'Developed and deployed a REST API serving the trained word-embedding model.',
    ],
    tech: ['Python', 'Beautiful Soup', 'Pandas', 'Gensim', 'Flask'],
  },
  {
    role: 'Abstract Algebra Teaching Assistant',
    employmentType: 'Part-time',
    company: 'Math Dept., Universitas Indonesia',
    companyLogo: '/companies/ui.png',
    companyLinkedinUrl: 'https://www.linkedin.com/school/1111713/',
    period: 'Feb 2017 – Dec 2017',
    highlights: [
      'Gave problem-solving tutorials and graded homeworks and quizzes covering groups, rings, fields, homomorphisms, and number theory.',
    ],
    tech: ['Abstract Algebra', 'Number Theory'],
  },
  {
    role: 'Math Tutor',
    employmentType: 'Part-time',
    company: 'Bimbingan Belajar Alumni 99',
    companyLogo: '/companies/alumni99.png',
    period: 'Mar 2016 – May 2018',
    highlights: ['Gave mathematics tutorials for junior and senior high school students.'],
    tech: ['High School Mathematics'],
  },
];

export const EDUCATION = {
  school: 'Universitas Indonesia',
  schoolLogo: '/companies/ui.png',
  schoolLinkedinUrl: 'https://www.linkedin.com/school/1111713/',
  degree: 'Sarjana Sains (S.Si) in Mathematics',
  period: 'Sep 2014 – Aug 2018',
  gpa: '3.44 / 4.00',
  thesisTitle: 'Homomorphic encryption application in machine learning',
  thesisTech: ['Python', 'Keras', 'NumPy', 'python-paillier'],
  externalCoursework:
    'Took external classes in the Faculty of Computer Science covering Object-Oriented Programming with Java and Web Development with Django.',
  externalTech: ['Java', 'Django'],
  organizations: [
    {
      name: 'LOGIKA',
      period: '2017',
      role: 'Event team — mathematics competition for high school students.',
    },
    {
      name: 'Teras Belajar FMIPA',
      period: '2015 – 2016',
      role: 'Voluntary tutoring program for orphanage students.',
    },
    {
      name: 'UKM Wushu UI',
      period: '2014 – 2016',
      role: 'College student club of Wushu.',
    },
    {
      name: 'Tossaka',
      period: '2015',
      role: 'Ticketing team — sold hundreds of tickets for the SBMPTN college entrance exam trial.',
    },
  ] as OrganizationActivity[],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'REST API (Intermediate)',
    issuer: 'HackerRank',
    issuerLinkedinUrl: 'https://www.linkedin.com/company/435210/',
    url: 'https://www.hackerrank.com/certificates/081ef9e43af7',
  },
  {
    name: 'Intro to Database Engineering',
    issuer: 'Udemy',
    issuerLinkedinUrl: 'https://www.linkedin.com/company/822535/',
    url: 'https://www.udemy.com/certificate/UC-4ab04614-17e8-4392-bf68-30204fdf7115/',
  },
  {
    name: 'Intro to Design Patterns',
    issuer: 'Udemy',
    issuerLinkedinUrl: 'https://www.linkedin.com/company/822535/',
    url: 'https://www.udemy.com/certificate/UC-16ac7c67-996d-4507-a494-b9625ae11713/',
  },
  {
    name: 'Node.js for MVC and REST APIs',
    issuer: 'Udemy',
    issuerLinkedinUrl: 'https://www.linkedin.com/company/822535/',
    url: 'https://www.udemy.com/certificate/UC-6cc1a66d-cd2d-41d0-a1d5-081b58ba3b19/',
  },
  {
    name: 'Supervised Learning with scikit-learn',
    issuer: 'DataCamp',
    issuerLinkedinUrl: 'https://www.linkedin.com/school/datacamp/',
    url: 'https://www.datacamp.com/statement-of-accomplishment/course/94281dfef191999b5f30a56cb6044014d8d7cf0a',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      'How did you build a career in software engineering after studying mathematics in college?',
    answer:
      'Undergraduate mathematics includes programming for computational coursework—such as linear algebra, calculus, and statistics—which is where I learned the fundamentals. During college, I also took external classes in the Computer Science faculty (OOP with Java and Web Development with Django). Beyond that, most of my software engineering foundation came from hands-on experience across internships, full-time roles, online courses, and practicing on HackerRank.',
  },
  {
    question: 'Why did you leave your previous companies?',
    answer:
      "It varies by role—in some cases I was affected by company layoffs, and in others I resigned to pursue new paths. Feel free to reach out and ask me directly if you'd like more context on a specific role.",
  },
  {
    question: 'Are you currently open to work?',
    answer:
      "I'm currently most interested in project-based work, though I remain open to discussing other opportunities. I'm also interested in pursuing a master's degree.",
  },
];
