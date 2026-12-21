export interface NavItem {
  id: string;
  label: string;
  href: string;
  code: string;
}

export interface ToolItem {
  name: string;
  category: string;
  note: string;
  logo?: string;
  logoBg?: string;
}

export interface WorkingStyleItem {
  number: string;
  title: string;
  note: string;
}

export interface ProjectStat {
  value: string;
  label: string;
}

export type ProjectCategory = 'product' | 'client' | 'passion';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  summary: string;
  role: string;
  tags: string[];
  accent: string;
  overview: string;
  problem: string;
  process: string[];
  solution: string;
  stats: ProjectStat[];
  link?: {
    label: string;
    href: string;
  };
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
  skills: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', code: '01' },
  { id: 'about', label: 'About', href: '#about', code: '02' },
  { id: 'skillset', label: 'Skillset', href: '#skillset', code: '03' },
  { id: 'projects', label: 'Work', href: '#projects', code: '04' },
  { id: 'experience', label: 'Journey', href: '#experience', code: '05' },
];

export const CONTACT_INFO = {
  email: 'safiudeen174@gmail.com',
  phone: '+91 9962088548',
  location: 'Nagapattinam, Tamil Nadu',
  linkedin: 'https://www.linkedin.com/in/shaik-safiudeen/',
  portfolio: 'https://shaik560.github.io/Safiudeen-Portfolio/',
  resume: './assets/Shaik_Safiudeen_Resume.pdf',
};

export const HERO_METRICS = [
  { value: '8+', label: 'Shipped Projects' },
  { value: '1.5 yrs', label: 'Product & Agency Craft' },
  { value: 'Figma → Code', label: 'Framer, React & Angular' },
];

export const MARQUEE_ITEMS = [
  'User Research',
  'Wireframing',
  'Interactive Prototyping',
  'Design Systems',
  'Framer Development',
  'Usability Testing',
  'Responsive UI',
  'React & Angular Handoff',
];

const FIGMA_SVG_DATA =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2038%2057'%20role='img'%3e%3ctitle%3eFigma%3c/title%3e%3cpath%20d='M19%2028.5C19%2023.2533%2023.2533%2019%2028.5%2019C33.7467%2019%2038%2023.2533%2038%2028.5C38%2033.7467%2033.7467%2038%2028.5%2038C23.2533%2038%2019%2033.7467%2019%2028.5Z'%20fill='%231ABCFE'/%3e%3cpath%20d='M0%2047.5C0%2042.2533%204.25329%2038%209.5%2038H19V47.5C19%2052.7467%2014.7467%2057%209.5%2057C4.25329%2057%200%2052.7467%200%2047.5Z'%20fill='%230ACF83'/%3e%3cpath%20d='M19%200V19H28.5C33.7467%2019%2038%2014.7467%2038%209.5C38%204.25329%2033.7467%200%2028.5%200H19Z'%20fill='%23FF7262'/%3e%3cpath%20d='M0%209.5C0%2014.7467%204.25329%2019%209.5%2019H19V0H9.5C4.25329%200%200%204.25329%200%209.5Z'%20fill='%23F24E1E'/%3e%3cpath%20d='M0%2028.5C0%2033.7467%204.25329%2038%209.5%2038H19V19H9.5C4.25329%2019%200%2023.2533%200%2028.5Z'%20fill='%23A259FF'/%3e%3c/svg%3e";

export const TOOLS: ToolItem[] = [
  {
    name: 'Figma',
    category: 'Core Interface',
    note: 'Auto layout, variants, component libraries, dev mode handoff.',
    logo: FIGMA_SVG_DATA,
    logoBg: '#ffffff',
  },
  {
    name: 'Framer',
    category: 'Motion & Web',
    note: 'Interactive, production-ready landing pages and micro-interactions.',
    logo: './assets/icons/framer.svg',
  },
  {
    name: 'WixStudio',
    category: 'Client Web',
    note: 'Rapid client site builds with custom responsive layouts.',
    logo: './assets/icons/wix.svg',
  },
  {
    name: 'WordPress',
    category: 'CMS Delivery',
    note: 'Responsive sites with themes, page builders, and plugins.',
    logo: './assets/icons/wordpress.svg',
  },
  {
    name: 'Dora',
    category: '3D Interactive',
    note: 'AI-assisted 3D and interactive website design.',
  },
  {
    name: 'Lovable',
    category: 'AI Prototyping',
    note: 'AI-assisted app and interface prototyping into working builds.',
    logo: './assets/lovable-BcQWU9Pd.png',
    logoBg: '#ffffff',
  },
  {
    name: 'Balsamiq',
    category: 'Low-Fidelity',
    note: 'Low-fidelity wireframing for early concepts.',
  },
  {
    name: 'Miro',
    category: 'Product Flows',
    note: 'Whiteboarding for user flows and early product thinking.',
    logo: './assets/icons/miro.svg',
  },
  {
    name: 'FigJam',
    category: 'Workshops',
    note: 'Collaborative boards for brainstorming and journey mapping in Figma.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'User Research',
    detail: 'Interviews, workflow shadowing, and real constraints before pixels.',
  },
  {
    step: '02',
    title: 'User Flows & Wireframing',
    detail: 'Low-fidelity structure and happy/edge paths locked early.',
  },
  {
    step: '03',
    title: 'Prototyping & Usability Testing',
    detail: 'Interactive Figma & Framer builds tested to remove friction.',
  },
  {
    step: '04',
    title: 'Design Systems & Responsive Handoff',
    detail: 'Consistent spacing, states, and components for React & Angular.',
  },
];

export const UX_SKILLS = [
  'User Research',
  'User Flows',
  'Wireframing',
  'Prototyping',
  'Usability Testing',
  'Responsive Design',
  'Design Systems',
];

export const WORKING_STYLE: WorkingStyleItem[] = [
  {
    number: '01',
    title: 'Client communication',
    note: 'Presents rationale to non-design stakeholders with reasoning, not opinion.',
  },
  {
    number: '02',
    title: 'Dev collaboration',
    note: 'CS background means smoother handoff with engineers.',
  },
  {
    number: '03',
    title: 'Fast iteration',
    note: 'Three rough directions over one polished guess.',
  },
  {
    number: '04',
    title: 'Self-direction',
    note: 'Scopes, prioritizes, and finishes without someone else setting the brief.',
  },
];

export const PROJECT_FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'product', label: 'Product design' },
  { id: 'client', label: 'Client work' },
  { id: 'passion', label: 'Passion projects' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'studycoach',
    title: 'StudyCoach AI',
    category: 'product',
    categoryLabel: 'Product Design',
    year: '2025',
    summary:
      'AI-driven career and study planning product for Indian college students — skill-gap detection, personalised roadmaps, and a burnout-aware planner.',
    role: 'Product Designer (Solo)',
    tags: ['Figma', 'UX Research', 'AI/UX'],
    accent: '#9b6dff',
    overview:
      'An AI-driven career and study planning product built for Indian college students juggling coursework, competitive exams, and career uncertainty at the same time.',
    problem:
      'Students had endless study resources but no single place that adapted to their schedule, skill gaps, or burnout risk — most planning tools assumed unlimited time and motivation.',
    process: [
      'Interviewed students across engineering and arts colleges to map real weekly routines.',
      'Mapped a skill-gap detection flow comparing stated goals against current progress.',
      'Prototyped a burnout-aware planner that adjusts workload based on self-reported energy.',
      'Ran informal usability passes with 6 students to catch onboarding and check-in friction.',
    ],
    solution:
      'A guided onboarding that builds a personalised roadmap in under 3 minutes, plus a daily planner that re-balances itself when a student falls behind.',
    stats: [
      { value: '3 min', label: 'Avg. onboarding' },
      { value: '6', label: 'Students tested' },
      { value: '12', label: 'Screens prototyped' },
    ],
  },
  {
    id: 'buildquick',
    title: 'BuildQuick',
    category: 'product',
    categoryLabel: 'B2B Mobile Product',
    year: '2025',
    summary:
      '13-screen B2B mobile app for construction material procurement — bulk ordering, real-time delivery tracking, and OTP-secured access.',
    role: 'UI/UX Designer',
    tags: ['Figma', 'Mobile UI', 'B2B'],
    accent: '#18d98b',
    overview:
      'A 13-screen B2B mobile app for construction material procurement, designed for site managers ordering from job sites, not offices.',
    problem:
      'Site managers placed bulk orders over phone calls and WhatsApp, with no reliable way to track delivery or verify who could approve an order.',
    process: [
      'Shadowed the procurement workflow to find where phone-call ordering broke down.',
      'Designed an OTP-secured approval flow so only authorized managers confirm large orders.',
      'Built a delivery tracking screen that prioritizes status clarity, usable in bright outdoor light.',
      'Structured bulk ordering around the material categories managers already use mentally.',
    ],
    solution:
      'A focused 13-screen flow: browse, bulk order, OTP approval, live tracking — designed for one-handed use on a job site.',
    stats: [
      { value: '13', label: 'Screens designed' },
      { value: 'OTP', label: 'Secured approval' },
      { value: '1-hand', label: 'Use optimized' },
    ],
  },
  {
    id: 'marketing-boutique',
    title: 'Marketing Boutique',
    category: 'client',
    categoryLabel: 'Client Web Build',
    year: '2025',
    summary:
      'Website for a GTM engineering agency serving B2B AI startups, built in Framer to convert technical founders into booked strategy calls.',
    role: 'Web Designer',
    tags: ['Framer', 'Web Design', 'B2B SaaS'],
    accent: '#4d94ff',
    overview:
      'A marketing website built in Framer for Marketing Boutique, a GTM engineering agency helping B2B AI startups with revenue architecture, GTM automation, and Agentic AI SEO (AEO/GEO).',
    problem:
      'A technical offer needed a site that positions the agency clearly and turns founders into booked strategy calls.',
    process: [
      'Home — positioning, framework overview, and growth outcomes.',
      'Results — case studies of client outcomes.',
      'About and Contact pages, pricing and packages, testimonials, and FAQ.',
    ],
    solution:
      'Designed and built end-to-end in Framer, with responsive layout, interactive sections, and a lead-capture flow to "Get Your Growth Audit".',
    stats: [
      { value: 'Live', label: 'Site status' },
      { value: 'Framer', label: 'Built end-to-end' },
    ],
    link: {
      label: 'Visit live site',
      href: 'https://sparkling-reservation-722042.framer.app/',
    },
  },
  {
    id: 'thespot',
    title: 'The Spot',
    category: 'client',
    categoryLabel: 'Freelance Client',
    year: '2024',
    summary:
      'Digital menu UI for a food court, focused on clear categorisation and an appetite-driving layout, optimised for screen and print.',
    role: 'UI Designer',
    tags: ['Figma', 'Visual Design', 'Print + Screen'],
    accent: '#ffaa2c',
    overview:
      'A digital menu interface for a food court, replacing a cluttered printed board with a browsable, appetite-driving screen and print-ready layout.',
    problem:
      'The printed menu buried popular items among dozens of categories and had no digital counterpart for in-app or kiosk ordering.',
    process: [
      'Audited the printed menu to see which categories actually drove orders.',
      'Reorganized items into clearer categories with hierarchy that prioritizes bestsellers.',
      'Designed one layout that works on a kiosk screen and as a printable PDF.',
    ],
    solution:
      'A clean, appetite-forward menu system with consistent rules for categorisation, pricing, and imagery — built once, deployed to screen and print.',
    stats: [
      { value: '2-in-1', label: 'Screen + print' },
      { value: '100%', label: 'Items recategorized' },
    ],
  },
  {
    id: 'deenconnect',
    title: 'DeenConnect',
    category: 'passion',
    categoryLabel: 'Passion Project',
    year: '2024',
    summary:
      'Self-directed mobile app bringing prayer times, Quran tracking, mosque locator, and community events into one place — 6 screens.',
    role: 'Product Designer (Solo)',
    tags: ['Figma', 'Mobile UI', 'Self Project'],
    accent: '#20b29a',
    overview:
      'A self-directed mobile app concept for Muslim daily life — prayer times, Quran tracking, mosque locator, and community events in one place, under the line "Stay Connected to Your Deen."',
    problem:
      'These habits usually live in several disconnected apps, with no single home for a daily routine.',
    process: [
      'Started from a low-fidelity onboarding wireframe to lock structure before visual style.',
      'Layered in a warm, mosque-inspired illustration style and a green/gold palette.',
      'Placed the four core features as one-tap entry points directly on onboarding.',
      'Carried the visual system through to 6 fully designed screens.',
    ],
    solution:
      'A calm onboarding-to-home experience that puts all four core habits one tap away.',
    stats: [
      { value: '6', label: 'Screens designed' },
      { value: '4', label: 'Core features unified' },
      { value: 'Solo', label: 'End-to-end' },
    ],
    link: {
      label: 'View in Figma',
      href: 'https://www.figma.com/design/eHzoE8BWF5FINNU39u6YGp/second-process?node-id=2369-21&t=LT6j68hrpaZ1vgNv-1',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'UI/UX Designer',
    company: 'Femtosoft Technologies',
    period: 'Jun 2026 — Present',
    current: true,
    points: [
      'Design dashboard software interfaces in Figma for an ongoing product, from wireframes through to high-fidelity UI.',
      'Hand off design files to the development team and work with them to build the UI in both React and Angular.',
      'Keep the built product matching the design by clarifying spacing, states and components as the team builds.',
    ],
    skills: ['Dashboard UI', 'Developer handoff', 'React & Angular'],
  },
  {
    role: 'UI/UX Designer',
    company: 'Zuntra Digital',
    period: '2024 — 2025',
    points: [
      'Designed the UI/UX for 5 client projects, starting with user research and wireframes and finishing with high-fidelity Figma prototypes.',
      'Worked with developers and product owners to turn user requirements into responsive, accessible designs.',
      'Tested prototypes with users and changed the designs based on what they struggled with, mainly to make navigation easier and tasks quicker to finish.',
    ],
    skills: ['Client projects', 'Usability testing', 'Accessible design'],
  },
  {
    role: 'Jr. Framer Designer',
    company: 'Coders Boutique (Remote)',
    period: 'Jan — Apr 2025',
    points: [
      'Designed and built responsive landing pages in Framer, with interactive components that stayed fast to load.',
      'Turned finished UI mockups into live, production-ready web pages.',
      'Worked remotely, delivering design and build work independently while keeping the team updated.',
    ],
    skills: ['Framer', 'Remote work', 'Page performance'],
  },
  {
    role: 'UI Designer (Freelance)',
    company: 'Self-employed',
    period: '2024 — Present',
    current: true,
    points: [
      'Designed a responsive food court ordering website in Figma, covering the whole flow from browsing the menu to placing an order.',
      'Set up a simple design system so the site looked and worked the same on mobile and desktop.',
      'Designed a digital menu with clear food categories that works on screen and in print.',
    ],
    skills: ['Design systems', 'Client communication'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Computer Science & Business Systems',
  detail: 'EGS Pillay Engineering College, Nagapattinam · CGPA 7.85',
  period: '2020 — 2024',
};
