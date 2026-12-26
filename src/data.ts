// =====================================================================
//  SITE SETTINGS — edit the text between the quotes. No coding needed.
// =====================================================================

export const site = {
  name: 'Kaysar Mahmud',
  brand: 'Kaysar Mahmud',               // shown next to your photo in the logo
  role: 'n8n Workflow Automation Freelancer | Business Process Automation',
  tagline: 'I Build n8n Workflows to Automate Your Leads, Spreadsheets, and Support Tickets.',
  intro: [
    'I help small businesses automate repetitive tasks, organize customer data, manage leads, and simplify daily operations using n8n.',
    'From lead management to appointment workflows and customer support automation, I build practical automation solutions that save time and reduce manual work.',
  ],
  pageTitle: 'n8n Workflow Automation Freelancer | Business Automation Services',
  description:
    'I build practical n8n workflow automation solutions for small businesses, including lead management, Google Sheets automation, email notifications, appointment workflows, and customer support automation.',

  // Image used when your site is shared on social media (public/images/og.png)
  shareImage: '/images/og.png',

  // ---- CONTACT: paste your real details between the quotes ----
  // Your Google Form link (starts with https://docs.google.com/forms/... or https://forms.gle/...).
  // Every "Contact Me", "Let's Work Together" and "Submit Your Project Inquiry" button uses this one link.
  formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfjNCjQfVtRzDjDh1LBOd_cCnRmcC2U0bp2pMXfGxw5tepooQ/viewform?usp=dialog',
  // Your professional email address, e.g. 'you@example.com'
  email: '',
  // Profile links. Add the full link to show it in the footer. Leave '' to hide it.
  socials: [
    { label: 'Fiverr', icon: 'siFiverr', url: 'https://www.fiverr.com/kaysar6808' },
    { label: 'Facebook', icon: 'siFacebook', url: 'https://www.facebook.com/profile.php?id=61597826907098' },
    { label: 'X', icon: 'siX', url: 'https://x.com/kaysar6808' },
    { label: 'Reddit', icon: 'siReddit', url: 'https://www.reddit.com/user/kaysar6808/' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/kaysar-mahmud-910a56458' },
    { label: 'Upwork', icon: 'siUpwork', url: 'https://www.upwork.com/freelancers/~0172d4356277e2312a?mp_source=share' },
  ],

  about: {
    heading: 'Hi, I’m a workflow automation builder who enjoys removing boring manual work.',
    paragraphs: [
      'I focus on building practical n8n workflows that help small businesses organize information, manage leads, automate notifications, and simplify daily operations.',
      'I enjoy understanding repetitive business processes and turning them into simple, organized automation workflows.',
      'My goal is to build reliable automation solutions that save time, reduce manual tasks, and make everyday business operations easier.',
    ],
    note: 'Every project on this site is a practice project built for learning and portfolio demonstration. None of them is paid client work.',
  },
};

// Where the buttons go. If formUrl is empty the buttons scroll to the Contact section instead.
export const formHref = site.formUrl || '#contact';
export const formExternal = !!site.formUrl;
export const formAttrs = formExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

// Set enabled:false to hide a service. Edit text freely.
export const services = [
  { enabled: true, icon: 'flow', title: 'n8n Workflow Automation', text: 'Custom n8n workflows that connect supported apps and take repetitive tasks off your plate.',
    examples: ['Connect supported applications', 'Automate repetitive tasks', 'Build workflows with conditions', 'Move information between apps'] },
  { enabled: true, icon: 'route', title: 'Lead Management Automation', text: 'Collect, organize and follow up on business leads without manual copying.',
    examples: ['Capture incoming lead details', 'Organize leads in Google Sheets', 'Categorize leads using your rules', 'Detect duplicate leads', 'Notify the right person'] },
  { enabled: true, icon: 'lifebuoy', title: 'Customer Support Automation', text: 'Sort and route incoming support requests so none get lost.',
    examples: ['Categorize incoming tickets', 'Assign priority levels', 'Route tickets to the right person', 'Track deadlines and ticket status'] },
  { enabled: true, icon: 'calendar', title: 'Appointment and Booking Automation', text: 'Simplify how appointment and booking requests are handled.',
    examples: ['Process appointment requests', 'Check available days and times', 'Detect scheduling conflicts', 'Send confirmations and notifications'] },
  { enabled: true, icon: 'table', title: 'Google Sheets and Data Automation', text: 'Keep spreadsheet data clean, organized and up to date automatically.',
    examples: ['Add and update records automatically', 'Clean and organize data', 'Detect duplicate information', 'Combine data from several sheets'] },
  { enabled: true, icon: 'mail', title: 'Email and Notification Automation', text: 'Send the right alerts to the right people at the right time.',
    examples: ['Notify you when new leads arrive', 'Send automatic business alerts', 'Route notifications by condition', 'Keep your team informed'] },
  { enabled: true, icon: 'shield', title: 'Workflow Error Handling and Improvement', text: 'Make workflows report problems, and improve existing ones.',
    examples: ['Set up failure notifications', 'Review and fix an existing workflow', 'Add checks for missing or wrong data', 'Make workflows more reliable'] },
  { enabled: true, icon: 'plug', title: 'Basic Application Integration', text: 'Connect apps that n8n already supports and pass data between them.',
    examples: ['Connect supported apps with n8n nodes', 'Move data from one app to another', 'Simple app-to-app workflows'] },
];

// The last block in the Services grid. Edit the text freely.
export const moreService = {
  title: 'Something Else in Mind?',
  text: 'Your task may not be on this list. If it is a practical n8n workflow, tell me what you need. I will review it and tell you honestly whether I can build it.',
  button: 'Tell Me What You Need',
};

// Text above the projects on the home page.
export const projectsIntro = {
  title: 'Small automation, less manual work',
  paragraphs: [
    'Many businesses do not lose customers because of bad service. They lose them in small moments — a reply sent late, a booking checked wrong, an order seen in the morning, a follow-up forgotten. These moments look small, but together they cost time, trust, and sales every week.',
    'The workflows below are built to protect those moments. Each one handles a repetitive task automatically, keeps a clear record, and alerts the right person at the right time — so the team can focus on customers, not copying information between tools.',
  ],
};

// Closing block under the projects (home page and Projects page).
export const moreProjects = {
  title: 'Can’t Find the Automation You Need?',
  text: 'If the service or project you need is not shown here, tell me about the problem you want to solve. I will review your request, discuss the requirements with you, and let you know honestly whether I can build a suitable solution.',
  note: 'Describe your problem, and I will suggest the next steps.',
  button: 'Describe Your Problem',
};

// Three honest groups. Move items between them as you grow.
export const skillGroups = [
  { key: 'work', title: 'Currently Working With', mark: '✓', blurb: 'Skills I use in my practice projects.',
    items: ['n8n', 'Workflow Design and Logic', 'Triggers and Actions', 'Google Sheets', 'Google Forms', 'Gmail', 'Data Transformation', 'Conditional Logic', 'Duplicate Detection', 'Error Handling'] },
  { key: 'learn', title: 'Currently Learning', mark: '↻', blurb: 'What I am studying right now. I do not offer these as advanced services yet.',
    items: ['APIs', 'HTTP Requests', 'JSON', 'Webhooks', 'API Authentication', 'Application Integration'] },
  { key: 'future', title: 'Future Learning Goals', mark: '→', blurb: 'My roadmap. These are goals, not current services.',
    items: ['JavaScript', 'Python', 'SQL', 'Advanced API Integration', 'AI Automation'] },
];

// Apps shown as logos. n8n is shown large as the core tool.
// Delete any line for an app you have not used. Keep this list honest.
// icon = a name from the simple-icons library (e.g. siGmail), or 'slack' (drawn by hand).
export const tools = [
  { name: 'Google Sheets', icon: 'siGooglesheets' },
  { name: 'Gmail', icon: 'siGmail' },
  { name: 'Google Forms', icon: 'siGoogleforms' },
  { name: 'Google Drive', icon: 'siGoogledrive' },
  { name: 'Google Calendar', icon: 'siGooglecalendar' },
  { name: 'Telegram', icon: 'siTelegram' },
  { name: 'Slack', icon: 'slack' },
  { name: 'Notion', icon: 'siNotion' },
  { name: 'Airtable', icon: 'siAirtable' },
];

export const steps = [
  { t: 'Understand the Project', d: 'I receive and review your request.' },
  { t: 'Discuss Requirements', d: 'We talk through the problem and agree on the scope.' },
  { t: 'Project Agreement', d: 'We confirm the price, deliverables and timeline.' },
  { t: 'Build and Test', d: 'I develop the automation and test it.' },
  { t: 'Deliver and Handover', d: 'I provide the completed workflow and the agreed documentation.' },
];

export const slogan = 'One Project. One Agreement. One Successful Handover.';
export const policy = 'I work on a project-by-project basis. Each project has an agreed scope, price, and delivery timeline. Development, testing, and handover are included as agreed. Ongoing maintenance, monitoring, and additional features are not included unless separately agreed.';

// Shown on every case study under "Project Deliverables".
export const deliverables = [
  'Completed n8n workflow',
  'Workflow JSON export',
  'Setup and configuration instructions',
  'Testing information',
  'Agreed handover documentation',
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];
export const footerNav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];
