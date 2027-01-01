// Single source of truth for the public home page.
// Experience, education and publication come from cv.js (taken from the CV PDF).

export const PROFILE = {
  name: 'Md. Abir Ul Islam',
  headline: 'Analyst · Strategic Planner · AI Agent Builder',
  intro:
    'I analyse business problems, plan the strategy, and then use AI agents to build the systems that solve them: dashboards, apps and assistants that help a business grow.',
  objective:
    'To use AI agents to build complex analytics and business systems that turn a company’s data into clear decisions and measurable growth.',
  location: 'Dhaka, Bangladesh',
  availability: 'Open to remote and hybrid roles',
  email: 'nexabir@gmail.com',
  linkedin: 'https://www.linkedin.com/in/md-abir-ul-islam',
  cvPath: '/CV%20of%20Md.%20Abir%20Ul%20Islam.pdf',
};

export const FACTS = [
  { label: 'Current role', value: 'Strategic Planner, AKIJ Resource' },
  { label: 'Experience', value: 'Professional work since 2020' },
  { label: 'Education', value: 'Executive MBA (MIS), University of Dhaka' },
  { label: 'Location', value: 'Dhaka, Bangladesh · Remote and hybrid' },
];

export const PROJECTS = [
  {
    image: '/assets/screens/marketing-erp-app.png',
    imageAlt: 'Sign-in screen of the Marketing ERP App',
    title: 'Marketing ERP App',
    summary:
      'Single-file PWA for a marketing team: 15 views, Supabase login with row-level security, live chat, KPI and revenue reports, and MAYA, an in-app assistant.',
    stack: ['Claude Code', 'Supabase RLS', 'PWA', 'In-app assistant'],
    live: 'https://arl-marketing-management-system.vercel.app',
    code: 'https://github.com/abir2022/marketing-erp-app',
  },
  {
    title: 'Drillab',
    icon: 'Bot',
    summary:
      'Robotics and AI lab platform: events, registrations, member portal and an admin panel, with Supabase edge functions.',
    stack: ['Lovable', 'React', 'Supabase'],
    // No live link: the previous URL returns 404. Add the current address here.
  },
  {
    image: '/assets/screens/dpiex-student-forum.png',
    imageAlt: 'Home page of the DPIE Student Forum',
    title: 'DPIE Student Forum',
    summary:
      'Alumni community for Dinajpur Polytechnic Institute: verified members, events, mentorship and a member directory.',
    stack: ['Web app', 'Membership', 'Events'],
    live: 'https://www.dpiexstudentforum.com/',
  },
  {
    image: '/assets/screens/financial-dashboard.png',
    imageAlt: 'Multi-company financial dashboard',
    imageNote: 'Screenshot uses synthetic demo data.',
    title: 'Multi-Company Financial Dashboard',
    summary:
      'Executive dashboard consolidating balance sheets and debt schedules across several companies, built with Chart.js.',
    stack: ['Chart.js', 'Finance', 'BI'],
    live: 'https://strategic-financial-dashboard-pi.vercel.app',
    code: 'https://github.com/abir2022/strategic-financial-dashboard',
  },
  {
    image: '/assets/screens/misaiagent.png',
    imageAlt: 'MisAIAgent chat interface',
    title: 'MisAIAgent',
    summary:
      'Grounded LLM agent for academic and departmental questions, answering from the records it is given.',
    stack: ['LLM', 'RAG', 'Edge functions'],
    live: 'https://misaiagent.vercel.app',
    code: 'https://github.com/abir2022/misaiagent',
  },
  {
    title: 'Ignite Lab',
    icon: 'Cpu',
    summary:
      'Virtual training platform with an interactive 3D drill-lab module. In development.',
    stack: ['React', 'Vite', '3D'],
    code: 'https://github.com/abir2022/ignite-lab',
    status: 'In development',
  },
];

export const SKILLS = [
  {
    group: 'Data and analytics',
    items: ['SQL', 'Python (NumPy, Pandas, Matplotlib, Seaborn)', 'Statistical analysis', 'Data modelling', 'ETL', 'Google Analytics'],
  },
  {
    group: 'BI and reporting',
    items: ['Power BI', 'Tableau', 'Excel (Power Query, Power Pivot, advanced formulas)'],
  },
  {
    group: 'Business analysis',
    items: ['Requirements and UAT', 'JIRA', 'Business cases', 'Budgets and targets', 'Stakeholder coordination'],
  },
  {
    group: 'AI agent building',
    items: ['Claude Code', 'Lovable', 'OpenAI APIs', 'React and Vite', 'Supabase (auth, RLS, edge functions)', 'Git'],
  },
];

export const OFFERS = [
  {
    title: 'AI-built web app',
    text: 'A working web app with a database and login. I analyse the process, plan the features, and build it with AI agents, delivering source code on your GitHub.',
    time: '7 to 14 business days',
  },
  {
    title: 'In-app assistant',
    text: 'An assistant panel inside your product that answers questions about your data and runs safe actions. Rule-based where an LLM is not needed.',
    time: '1 to 2 weeks',
  },
  {
    title: 'Dashboards and reporting',
    text: 'Dashboards and reporting automation on your data, including executive KPIs and monthly reports that refresh without manual work.',
    time: 'Scoped per project',
  },
];

export const CLIENTS = [
  'Akij Resource',
  'Anwar Group of Industries',
  'Daffodil Family',
  'Global Entrepreneurship Network (GEN)',
  'Biggani.org',
  'DRILLAB',
  'LearnTime',
  'DPI Entrepreneurship Club',
];

// Client logos from public/assets/clients. Files with spaces are encoded when rendered.
export const CLIENT_LOGOS = [
  { name: 'Akij Resource', file: 'akij-resource.png' },
  { name: 'Anwar Group', file: 'Anwar-Group.jpg' },
  { name: 'Daffodil Family', file: 'Daffodil Family.png' },
  { name: 'Global Entrepreneurship Network', file: 'GEN.png' },
  { name: 'Biggani.org', file: 'biggani.org.png' },
  { name: 'DRILLAB', file: 'DRILLAB.png' },
  { name: 'LearnTime', file: 'learntime.png' },
  { name: 'DPI Entrepreneurship Club', file: 'DPI-Entrepreneurship-Club.png' },
];

export const PROCESS = [
  { title: 'Understand', text: 'Study the business, its data and its goals.' },
  { title: 'Plan', text: 'Set the KPIs, the scope and the strategy.' },
  { title: 'Build with AI', text: 'AI agents build the system in small, checked steps.' },
  { title: 'Deliver', text: 'A working system that helps the business grow.' },
];
