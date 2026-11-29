// Single source of truth for public professional information.
// A null value means information was not supplied, not that the activity never occurred.
export const personal = {
  name: 'Rahul Binu', initials: 'RB', role: 'Software Engineer', specialization: 'Java Backend Development',
  location: 'Kerala, India', targetLocation: 'Dubai, UAE', openTo: 'International opportunities', region: 'UAE',
  targetRoles: ['Software Engineer', 'Software Developer', 'Java Developer', 'Backend Developer', 'Application Developer'],
};
export const navigation = [
  { id: 'overview', label: 'Overview', icon: 'home', command: 'Go to Overview', subtitle: 'Identity & focus' },
  { id: 'experience', label: 'Experience', icon: 'briefcase', command: 'View Experience', subtitle: 'Career trajectory' },
  { id: 'projects', label: 'Projects', icon: 'layers', command: 'Explore Projects', subtitle: 'Selected work' },
  { id: 'engineering', label: 'Engineering', icon: 'network', command: 'View Tech Stack', subtitle: 'Systems & tools' },
  { id: 'about', label: 'About', icon: 'user', command: 'About Rahul', subtitle: 'The person behind the work' },
];
export const hero = {
  headline: { lead: 'I build software', continuation: 'that solves', emphasis: 'real-world problems.' },
  introduction: 'A software engineer focused on Java backend development, enterprise applications, and building practical software products that people can use.',
  kicker: 'ENGINEERING / PRODUCT / SYSTEMS',
  identityLabel: "THE ENGINEER'S DIGITAL SPACE",
  featuredLabel: 'Offline software. Real client.',
  systemCaption: 'An interactive concept map of my engineering focus.',
};
export const socialLinks = [
  { id: 'email', label: 'Email', icon: 'mail', href: 'mailto:iamrahulbinu@gmail.com', value: 'iamrahulbinu@gmail.com', command: 'Send Email' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/rahul-binu/', value: 'linkedin.com/in/rahul-binu', command: 'Open LinkedIn' },
  { id: 'github', label: 'GitHub', icon: 'github', href: null, value: null, command: 'Open GitHub' },
];
export const contact = {
  headline: 'Have an interesting engineering problem or opportunity? Let’s connect.',
  resume: { href: './resume.pdf', filename: 'Rahul_Binu_Resume.pdf', label: 'Download résumé', note: 'Portfolio résumé prepared from the supplied professional profile.' },
};
export const experience = [
  { id: 'ecs-fin', company: 'ECS Fin', role: 'Software Engineer', period: 'July 2026 – Present', shortPeriod: 'JUL 2026 — NOW', current: true, sector: 'Fintech',
    summary: 'Currently working as a software engineer in fintech, with a focus on Java backend development.',
    responsibilities: ['Software engineering in the financial technology domain.'], achievements: [], technologies: [],
    note: 'Specific assignment details, employer-specific technology use and quantified outcomes have not been supplied.' },
  { id: 'ignosi-lead', company: 'Ignosi Enterprises', role: 'Lead Developer', period: 'February 2026 – July 2026', shortPeriod: 'FEB — JUL 2026', current: false, sector: 'Enterprise software',
    summary: 'Progressed into a lead development role after working on enterprise applications.',
    responsibilities: ['Took ownership of architecture and development decisions.'], achievements: ['Progressed from Software Developer to Lead Developer.'], technologies: [], note: 'The profile does not specify team size, project metrics or an employer-specific stack.' },
  { id: 'ignosi-dev', company: 'Ignosi Enterprises', role: 'Software Developer', period: 'May 2024 – February 2026', shortPeriod: 'MAY 2024 — FEB 2026', current: false, sector: 'Enterprise software',
    summary: 'Began my professional journey developing software for enterprise ERP and financial applications.',
    responsibilities: ['Worked on enterprise ERP and financial applications.'], achievements: [], technologies: [], note: 'Specific project assignments and measured outcomes have not been supplied.' },
];
export const skills = [
  { id: 'backend', label: 'Backend', icon: 'code', description: 'Application logic and service interfaces', items: [
      { name: 'Java', usage: 'My primary backend specialization. Java is also the confirmed technology for the offline Kovil product.', related: ['kovil'] },
      { name: 'Spring Boot', usage: 'Part of my Java backend development background; used as an application-development framework.' },
      { name: 'Spring MVC', usage: 'Included in my backend technology background, for web application and request-handling concepts.' },
      { name: 'REST APIs', usage: 'Part of my backend background, covering service interfaces and application integration.' },
      { name: 'Hibernate', usage: 'Part of my persistence and object-relational mapping background.' },
      { name: 'JPA', usage: 'Part of my Java persistence background, for mapping application objects to relational data.' },
    ] },
  { id: 'database', label: 'Database', icon: 'database', description: 'Relational data and persistence', items: [
      { name: 'MySQL', usage: 'Relational database technology included in my technical background.' },
      { name: 'PostgreSQL', usage: 'Relational database technology included in my technical background.' },
      { name: 'SQL', usage: 'Part of my database background, for querying and working with relational data.' },
    ] },
  { id: 'architecture', label: 'Architecture', icon: 'network', description: 'Service boundaries and system structure', items: [
      { name: 'Microservices', usage: 'Part of my software architecture background, focused on service-oriented decomposition.' },
      { name: 'Modular Monolith', usage: 'An architectural approach included in my technical background: organizing a single application into well-defined modules.' },
      { name: 'Layered Architecture', usage: 'An architectural approach in my background, separating application responsibilities.' },
      { name: 'Event-Driven Systems', usage: 'Included in my architecture background, covering asynchronous communication between system components.' },
    ] },
  { id: 'tools', label: 'Infrastructure & tools', icon: 'terminal', description: 'Messaging, workflows and development tooling', items: [
      { name: 'Kafka', usage: 'Messaging and event-streaming technology included in my technical background.' },
      { name: 'Redis', usage: 'In-memory data technology included in my technical background.' },
      { name: 'Camunda', usage: 'Workflow and process-orchestration technology included in my technical background.' },
      { name: 'Git', usage: 'Version control included in my development toolkit.' },
      { name: 'Maven', usage: 'Java build and dependency-management tooling included in my development background.' },
      { name: 'Linux', usage: 'Operating-system environment included in my technical background.' },
    ] },
];
export const projects = [
  { id: 'kovil', number: '01', title: 'Kovil Vazhipad & Accounts Management System', shortTitle: 'Kovil', category: 'Independent product', status: 'Delivered · one client', featured: true, visual: 'kovil',
    description: 'An offline-first desktop application for temple vazhipads, receipts, accounts, stock and reporting.',
    problem: 'Daily temple operations can involve separate registers, manual calculations, repeated receipt handling and stock tracking. Kovil brings these workflows into one application designed for non-technical users.',
    contribution: 'Independently built by Rahul Binu. Developed and delivered the software product for one real client.',
    deployment: 'Used by one client. Client identity is private.',
    stack: ['Java'], architecture: 'Offline desktop application with a local database, role-based access and manual or automatic backups. The database engine and additional frameworks are not confirmed.',
    characteristics: ['Fully offline', 'Local database', 'Automatic calculations', 'Report generation'],
    modules: [
      { id: 'pooja', name: 'Pooja Master', icon: 'list', details: ['Add, edit and delete pooja records.', 'Maintain names, rates, categories, deities and remarks.', 'Search and view records.'] },
      { id: 'receipt', name: 'Vazhipad & Receipt', icon: 'receipt', details: ['Enter devotee details and select multiple poojas.', 'Calculate totals automatically and print two-copy receipts.', 'Reprint or cancel receipts.'] },
      { id: 'cash', name: 'Cash Management', icon: 'wallet', details: ['Record daily income and expenses.', 'Maintain opening balance, income, expenses and closing balance.', 'View daily summaries.'] },
      { id: 'accounting', name: 'Accounting', icon: 'book', details: ['Manage income and expense ledgers, assets and liabilities.', 'Update records automatically from transactions.', 'Generate transaction reports.'] },
      { id: 'stock', name: 'Stock Management', icon: 'box', details: ['Track items such as oil, banana and ghee.', 'Record stock-in from purchases or donations and stock-out from usage.', 'Automatically update current stock; view history and usage reports.'] },
      { id: 'reports', name: 'Reports', icon: 'chart', details: ['Daily collection, pooja-wise and date-range reports.', 'Income, expense and stock summaries.', 'Export PDF/Excel and print reports.'] },
      { id: 'users', name: 'User Management', icon: 'users', details: ['Secure login.', 'Admin and Staff roles.', 'Role-based access.'] },
      { id: 'backup', name: 'System & Backup', icon: 'database', details: ['Fully offline operation and a local database.', 'Manual or automatic backup, including external storage.', 'Ready-to-use desktop application.'] },
    ],
    workflows: [
      { name: 'Vazhipad to accounting', steps: [
          { name: 'Pooja Master', module: 'pooja', text: 'Maintain the catalogue and rates.' }, { name: 'Vazhipad Entry', module: 'receipt', text: 'Select poojas and record devotee information.' }, { name: 'Receipt', module: 'receipt', text: 'Calculate the total and print receipts.' }, { name: 'Cash', module: 'cash', text: 'Capture daily cash movements.' }, { name: 'Accounting', module: 'accounting', text: 'Maintain and update ledgers.' }, { name: 'Reports', module: 'reports', text: 'Review and export transaction summaries.' },
        ] },
      { name: 'Inventory lifecycle', steps: [
          { name: 'Stock In', module: 'stock', text: 'Record purchases or donations.' }, { name: 'Tracking', module: 'stock', text: 'Maintain current inventory.' }, { name: 'Stock Usage', module: 'stock', text: 'Record items used.' }, { name: 'Stock Reports', module: 'reports', text: 'Review history and usage.' },
        ] },
    ], screenshots: [],
  },
  { id: 'jewellery', number: '02', title: 'Jewellery Management ERP', shortTitle: 'Jewellery ERP', category: 'Enterprise applications', visual: 'erp', status: null, description: 'An enterprise software project in the jewellery management domain.', problem: null, contribution: null, stack: [], modules: [], workflows: [], screenshots: [] },
  { id: 'ksfe', number: '03', title: 'KSFE Live Auction Module', shortTitle: 'Live Auction', category: 'Financial applications', visual: 'auction', status: null, description: 'A financial application module focused on live auctions.', problem: null, contribution: null, stack: [], modules: [], workflows: [], screenshots: [] },
  { id: 'call-app', number: '04', title: 'CallApp', shortTitle: 'CallApp', category: 'Software project', visual: 'call', status: null, description: 'A software project included in my selected work.', problem: null, contribution: null, stack: [], modules: [], workflows: [], screenshots: [] },
];
export const achievements = [
  { title: 'Independent product delivery', detail: 'Built and delivered Kovil for one real client.', project: 'kovil' },
  { title: 'Career progression', detail: 'Progressed from Software Developer to Lead Developer at Ignosi Enterprises.' },
];
export const education = [{ name: 'Master of Computer Applications', abbreviation: 'MCA', status: 'Currently pursuing' }, { name: 'Bachelor of Computer Applications', abbreviation: 'BCA', status: 'Completed' }];
export const certifications = [];
export const about = {
  headline: 'From building applications to owning outcomes.',
  intro: 'My journey has moved from software development to technical ownership and independent product delivery. I am currently a Software Engineer in fintech, with a focus on Java backend development.',
  chapters: [
    { period: '2024', title: 'Building a foundation', detail: 'Started as a Software Developer at Ignosi Enterprises, working on enterprise ERP and financial applications.' },
    { period: '2026', title: 'Taking ownership', detail: 'Progressed to Lead Developer, taking ownership of architecture and development decisions.' },
    { period: 'PRODUCT', title: 'Building independently', detail: 'Developed Kovil, an offline desktop application used by one client.' },
    { period: 'NOW', title: 'Engineering in fintech', detail: 'Working as a Software Engineer at ECS Fin while pursuing an MCA and exploring international opportunities.' },
  ],
};
export const principles = [
  { id: 'understand', number: '01', title: 'Understand the system', description: 'I value understanding the business problem, architecture, and dependencies before implementing a solution.', steps: ['Business problem', 'System boundaries', 'Solution'] },
  { id: 'optimize', number: '02', title: 'Optimize what matters', description: 'I focus on solving practical engineering problems, improving performance, and building efficient workflows.', steps: ['Observe', 'Identify bottleneck', 'Improve'] },
  { id: 'own', number: '03', title: 'Own the outcome', description: 'I believe software engineering extends beyond writing code to include reliability, maintainability, and delivery.', steps: ['Build', 'Verify', 'Deliver'] },
];
export const site = { personal, navigation, hero, about, socialLinks, experience, skills, projects, achievements, education, certifications, contact, principles };
