// Case-study content for the project pages at /project/<id>.
// Facts come from the project entries (profile.js, projectsData.js, projectArchitecture.js).
// The cost and time fields are indicative estimates for a similar build. Edit them here to change the pages.

export const projectDetails = [
  {
    id: 'marketing-erp-app',
    title: 'Marketing ERP App',
    category: 'Business web app',
    status: 'Live',
    summary:
      'Single-file PWA for a marketing team: 15 views, Supabase login with row-level security, live chat, KPI and revenue reports, and MAYA, an in-app assistant.',
    intro:
      'A marketing team tracked tasks, KPIs and monthly revenue across spreadsheets and chat. Nobody could see another person\'s work, and reports arrived after the month closed. This app puts the whole team in one installable web app.',
    stack: ['Claude Code', 'Supabase RLS', 'PWA', 'In-app assistant'],
    live: 'https://arl-marketing-management-system.vercel.app',
    code: 'https://github.com/abir2022/marketing-erp-app',
    image: '/assets/screens/marketing-erp-app.png',
    imageAlt: 'Sign-in screen of the Marketing ERP App',
    buildMethod:
      'Built with Claude Code. I wrote a skill file, plan documents and specs, then the agent built the app in small steps. I checked each step of the work.',
    components: [
      { name: 'Team workspace', tech: 'Single-file HTML PWA', detail: '15 views for tasks, KPIs, monthly revenue, team chat and reports. Installs on desktop and mobile.' },
      { name: 'Login and roles', tech: 'Supabase Auth, PostgreSQL, row-level security', detail: '5 roles. Each role sees and changes only the rows it should.' },
      { name: 'Live team chat', tech: 'Inside the app', detail: 'Team members talk inside the app, next to the work.' },
      { name: 'KPI and revenue reports', tech: 'Reports inside the app', detail: 'KPI approvals and scores, monthly revenue and reports in one place.' },
      { name: 'MAYA assistant', tech: 'Rule-based, runs in the app', detail: 'Sends morning briefs, reads Word and PDF files, answers policy questions and runs actions from chat. It uses local arithmetic and text matching, not an LLM call.' },
    ],
    steps: [
      { title: 'Map the work', text: 'Listed the team\'s daily work: tasks, KPIs, monthly revenue, reports and the chat they used before.' },
      { title: 'Write the build plan', text: 'Wrote the skill file, plan documents and specs for the AI agent.' },
      { title: 'Build in small steps', text: 'The agent built the views and the data model step by step. Each step was checked before the next one.' },
      { title: 'Add login and roles', text: 'Added Supabase login and row-level security so each of the 5 roles sees only its own rows.' },
      { title: 'Add MAYA', text: 'Added the in-app assistant with morning briefs, file reading and chat actions.' },
      { title: 'Test and publish', text: 'Tested each role and published the app online, with the source code on GitHub.' },
    ],
    problems: [
      { title: 'Work hidden in separate files', text: 'Tasks, KPIs and revenue lived in different files and chat. Managers could not see the team\'s work in one place.' },
      { title: 'Late reports', text: 'Reports arrived after the month closed, so the team acted late.' },
      { title: 'Access for each role', text: 'Each person needed a different level of access. One shared sheet or password cannot give that.' },
      { title: 'Repeated questions', text: 'The same policy and daily-number questions took manager time every day.' },
    ],
    estimate: {
      cost: '$3,000 – $6,000',
      time: '4 – 6 weeks',
      note: 'Indicative estimate for a similar build in USD. Final scope and price are agreed after a short call.',
      includes: [
        'Working PWA on a live URL',
        'Supabase database, login and role rules for 5 roles',
        '15 views: tasks, KPIs, revenue, chat and reports',
        'MAYA in-app assistant',
        'Source code with README, skill file and plan documents',
      ],
    },
  },
  {
    id: 'drillab',
    title: 'Drillab',
    category: 'Robotics and AI lab platform',
    status: '',
    summary:
      'Robotics and AI lab platform: events, registrations, member portal and an admin panel, with Supabase edge functions.',
    intro:
      'A robotics and AI learning lab in Dinajpur needed one place for events, programs, registrations, member cards and public content, run by a small team. Drillab is the first app I built with an AI agent (Lovable).',
    stack: ['Lovable', 'React', 'TypeScript', 'Supabase', 'Three.js', 'Drizzle'],
    image: '',
    buildMethod:
      'Built with Lovable. I directed the agent with prompts and checked the result. The front end is React with TypeScript. Supabase holds the data and runs 9 edge functions. The database schema and migrations use Drizzle.',
    components: [
      { name: 'Public website', tech: 'React + TypeScript, Three.js', detail: 'Home page with a 3D robot hero, programs, events, blog and gallery.' },
      { name: 'Member portal', tech: 'Supabase member data', detail: 'One place for members after sign-up, with member cards and registrations.' },
      { name: 'Sign-up approval', tech: 'Supabase Edge Functions', detail: 'New sign-ups go to the team for approval before the member gets access.' },
      { name: 'Admin panel', tech: '12 editors', detail: 'Editors for programs, events, registrations, members, blog, gallery and site text.' },
      { name: 'Files and feeds', tech: 'Edge functions: media, CV download, RSS', detail: 'Handles media uploads, CV download and the RSS feed.' },
      { name: 'Database', tech: 'Supabase + Drizzle migrations', detail: 'Tables for members, programs, events, registrations and media.' },
    ],
    steps: [
      { title: 'List the lab\'s needs', text: 'Programs, events, registrations, members, public content and a small team to run it.' },
      { title: 'Build the public pages', text: 'Directed Lovable to build the home, programs, events, blog and gallery pages.' },
      { title: 'Add the 3D hero', text: 'Added a Three.js robot hero on the home page.' },
      { title: 'Model the data', text: 'Created the database schema with Drizzle and added migrations.' },
      { title: 'Add the server functions', text: 'Added 9 Supabase Edge Functions for sign-up approval, user management, CV download, media and RSS.' },
      { title: 'Add the admin panel', text: 'Added 12 editors so the team can publish content without code.' },
    ],
    problems: [
      { title: 'Registrations in many places', text: 'Forms, member lists and event sign-ups lived in separate files.' },
      { title: 'No single publishing place', text: 'The small team had no one place to publish events, programs and blog posts.' },
      { title: 'Slow manual approval', text: 'Every new member needed a manual check before access.' },
      { title: 'Modern public face', text: 'A modern public site with a 3D robot hero shows the lab\'s robotics work.' },
    ],
    estimate: {
      cost: '$2,500 – $5,000',
      time: '4 – 6 weeks',
      note: 'Indicative estimate for a similar build in USD. Final scope and price are agreed after a short call.',
      includes: [
        'Public site with programs, events, blog and gallery',
        '3D robot hero',
        'Member portal and registration flow',
        'Sign-up approval and user management',
        'Admin panel with content editors',
        'Supabase database, migrations and edge functions',
      ],
    },
  },
  {
    id: 'dpiex-student-forum',
    title: 'DPIE Student Forum',
    category: 'Alumni community platform',
    status: 'Live',
    summary:
      'Alumni community for Dinajpur Polytechnic Institute: verified members, events, mentorship and a member directory.',
    intro:
      'Alumni of Dinajpur Polytechnic Institute had no verified place to reconnect, join events or mentor current students. DPIE Student Forum gives them one community in a live web app.',
    stack: ['Web app', 'Membership', 'Events'],
    live: 'https://www.dpiexstudentforum.com/',
    image: '/assets/screens/dpiex-student-forum.png',
    imageAlt: 'Home page of the DPIE Student Forum',
    buildMethod:
      'Built as a web app and shipped live. Member profiles are verified before a member joins, so the community stays trusted.',
    components: [
      { name: 'Verified member profiles', tech: 'Membership', detail: 'Ex-students get a verified profile before they join the community.' },
      { name: 'Events', tech: 'Community', detail: 'Alumni events in one place, so members can find and join them.' },
      { name: 'Mentorship', tech: 'Community', detail: 'Alumni can mentor current students.' },
      { name: 'Member directory', tech: 'Community', detail: 'Find and reconnect with alumni of Dinajpur Polytechnic Institute.' },
      { name: 'Institute history', tech: 'Content', detail: 'Keeps the institute\'s engineering legacy recorded in one place.' },
    ],
    steps: [
      { title: 'Set the goal', text: 'A verified alumni community for Dinajpur Polytechnic Institute.' },
      { title: 'Build public pages', text: 'Pages for events, mentorship, the member directory and the institute\'s history.' },
      { title: 'Add verified members', text: 'A verification step gives each ex-student a verified profile before joining.' },
      { title: 'Launch', text: 'Published live at dpiexstudentforum.com.' },
    ],
    problems: [
      { title: 'Alumni lost contact', text: 'Ex-students had no verified place to reconnect.' },
      { title: 'Scattered event news', text: 'Events were announced in different channels, so people missed them.' },
      { title: 'No route to mentors', text: 'Current students had no easy way to reach alumni for advice.' },
      { title: 'History not recorded', text: 'The institute\'s engineering legacy was not kept in one place.' },
    ],
    estimate: {
      cost: '$1,200 – $2,500',
      time: '2 – 3 weeks',
      note: 'Indicative estimate for a similar build in USD. Final scope and price are agreed after a short call.',
      includes: [
        'Live website',
        'Verified member profiles and sign-up',
        'Events listing',
        'Mentorship section',
        'Member directory',
        'Institute history pages',
      ],
    },
  },
  {
    id: 'strategic-financial-dashboard',
    title: 'Multi-Company Financial Dashboard',
    category: 'Finance and BI dashboard',
    status: 'Live',
    summary:
      'Executive dashboard consolidating balance sheets and debt schedules across several companies, built with Chart.js.',
    intro:
      'Finance leaders with several companies must read many P&L statements, debt schedules and balance sheets. This dashboard consolidates them into one executive view, so the group can compare companies and act earlier.',
    stack: ['Chart.js', 'Finance', 'BI'],
    live: 'https://strategic-financial-dashboard-pi.vercel.app',
    code: 'https://github.com/abir2022/strategic-financial-dashboard',
    image: '/assets/screens/financial-dashboard.png',
    imageAlt: 'Multi-company financial dashboard',
    imageNote: 'The public demo and screenshot use synthetic example data.',
    buildMethod:
      'Built as an interactive web dashboard with Chart.js charts. The model covers 5 subsidiary balance sheets, P&L, debt schedules and working capital.',
    components: [
      { name: 'Consolidated balance sheet', tech: 'Executive view', detail: 'Brings 5 subsidiary balance sheets into one view.' },
      { name: 'P&L and EBITDA variance', tech: 'Variance analysis', detail: 'Shows EBITDA variance across business units, so managers see where results moved.' },
      { name: 'Debt schedules', tech: 'Finance model', detail: 'Tracks debt across companies and shows debt-to-equity leverage ratios.' },
      { name: 'Working capital', tech: 'Finance model', detail: 'Shows working capital cycles for the group.' },
      { name: 'Charts and KPIs', tech: 'Chart.js', detail: 'Interactive charts for KPIs and comparisons between companies.' },
    ],
    steps: [
      { title: 'Define the finance model', text: 'Set the companies, balance sheets, P&L and debt schedules to bring together.' },
      { title: 'Build the consolidation view', text: 'Combined 5 subsidiary balance sheets in one dashboard.' },
      { title: 'Add analysis', text: 'Added EBITDA variance, working capital cycles and debt-to-equity ratios.' },
      { title: 'Add charts', text: 'Built the interactive views with Chart.js.' },
      { title: 'Publish', text: 'Published the live dashboard with synthetic example data and source code on GitHub.' },
    ],
    problems: [
      { title: 'Statements in different files', text: 'Balance sheets and P&L across subsidiaries were hard to compare in real time.' },
      { title: 'Manual reconciliation', text: 'Combining the numbers by hand took over 12 hours each month.' },
      { title: 'Leverage tracked by hand', text: 'Debt-to-equity and working capital changes came late.' },
    ],
    estimate: {
      cost: '$900 – $1,800',
      time: '1 – 2 weeks',
      note: 'Indicative estimate for a similar build in USD. Final scope and price are agreed after a short call.',
      includes: [
        'Consolidated dashboard for up to 5 companies',
        'Balance sheets, P&L and debt schedules',
        'EBITDA variance and leverage ratios',
        'Working capital view',
        'Chart.js charts',
        'Live deployment and source code',
      ],
    },
  },
  {
    id: 'misaiagent',
    title: 'MisAIAgent',
    category: 'Grounded LLM agent',
    status: 'Live',
    summary:
      'Grounded LLM agent for academic and departmental questions, answering from the records it is given.',
    intro:
      'University departments keep faculty rosters, course catalogues and prerequisites in separate databases. Staff spend many hours answering the same questions. MisAIAgent answers in plain language, and only from the records it is given.',
    stack: ['LLM', 'RAG', 'Edge functions', 'React PWA', 'Supabase', 'Groq LLM'],
    live: 'https://misaiagent.vercel.app',
    code: 'https://github.com/abir2022/misaiagent',
    image: '/assets/screens/misaiagent.png',
    imageAlt: 'MisAIAgent chat interface',
    buildMethod:
      'Built as a React PWA. Supabase PostgreSQL holds the faculty and course records. Serverless edge functions call the Groq LLM and return grounded answers. Strict context prompts keep each answer inside the records.',
    components: [
      { name: 'Question box', tech: 'React PWA', detail: 'Ask questions in plain language about faculty, courses and prerequisites.' },
      { name: 'Records store', tech: 'Supabase PostgreSQL', detail: 'Faculty rosters, course catalogue and prerequisites. These rows are the only context for answers.' },
      { name: 'Retrieval and model', tech: 'Groq LLM via serverless edge functions', detail: 'Finds the matching rows and sends only them to the model.' },
      { name: 'Grounding rules', tech: 'Strict context boundary prompts', detail: 'The answer stays tied to the records it is given.' },
      { name: 'Filters', tech: 'Multi-parameter queries', detail: 'Filters across course and instructor rosters in one question.' },
    ],
    steps: [
      { title: 'Choose the records', text: 'Faculty rosters, courses and prerequisites that hold the answers.' },
      { title: 'Load the data', text: 'Loaded the records into Supabase PostgreSQL.' },
      { title: 'Call the model', text: 'Added serverless edge functions that call the Groq LLM.' },
      { title: 'Lock answers to records', text: 'Added strict context prompts so answers stay inside the given rows.' },
      { title: 'Build the interface', text: 'Built the React PWA question box.' },
      { title: 'Test and publish', text: 'Checked answers against the records and published the app with source on GitHub.' },
    ],
    problems: [
      { title: 'Repeated questions', text: 'Staff answered the same course, faculty and prerequisite questions many times.' },
      { title: 'Untrustworthy chatbots', text: 'General chatbots give answers that are not in the records, so students cannot rely on them.' },
      { title: 'Records in silos', text: 'Rosters and course data sit in separate places. Questions across them take time.' },
      { title: 'Slow search', text: 'Slow tools do not get used at an office desk. The project notes sub-600 ms answers to keep it usable.' },
    ],
    estimate: {
      cost: '$1,200 – $2,800',
      time: '2 – 3 weeks',
      note: 'Indicative estimate for a similar build in USD. Final scope and price are agreed after a short call.',
      includes: [
        'React PWA question interface',
        'Records loaded in Supabase PostgreSQL',
        'Edge functions calling the Groq LLM',
        'Grounding prompts and filters',
        'Live deployment and source code',
      ],
    },
  },
  {
    id: 'ignite-lab',
    title: 'Ignite Lab',
    category: 'Virtual training platform',
    status: 'In development',
    summary:
      'Virtual training platform with an interactive 3D drill-lab module. In development.',
    intro:
      'Technical and vocational institutions cannot give every student enough time on real machinery. Equipment is costly and risky for beginners. Ignite Lab gives students hands-on practice in a standard browser, with no installation.',
    stack: ['React', 'Vite', '3D', 'Supabase', 'Tailwind CSS'],
    code: 'https://github.com/abir2022/ignite-lab',
    image: '',
    buildMethod:
      'Built with React, Vite and Tailwind CSS. The drill-lab runs in the browser as an interactive 3D module. Supabase handles role-based accounts, progress and grading. The platform is still in development.',
    components: [
      { name: 'Training portal', tech: 'React + Vite + Tailwind CSS', detail: 'Courses, live sessions and a student dashboard.' },
      { name: '3D drill-lab', tech: 'Interactive 3D in the browser', detail: 'Virtual maintenance drills that run in a standard browser with no installation. Example drill: lock out the power, remove the motor guard, replace the worn bearing, test the motor.' },
      { name: 'Accounts and roles', tech: 'Supabase', detail: 'Role-based accounts for students and teachers.' },
      { name: 'Courses and grading', tech: 'Platform modules', detail: 'Lesson pacing, assignment submission, progress and grading in one place.' },
    ],
    steps: [
      { title: 'Map the training workflow', text: 'Courses, live sessions, drills, progress and grading.' },
      { title: 'Build the portal', text: 'Student dashboard, course pages and live sessions.' },
      { title: 'Build the drill-lab', text: 'An interactive 3D drill module that runs in the browser.' },
      { title: 'Add accounts', text: 'Role-based accounts on Supabase for students and teachers.' },
      { title: 'Add grading', text: 'Lesson pacing, assignment submission and grading.' },
      { title: 'Still in development', text: 'The drill modules and testing are in progress.' },
    ],
    problems: [
      { title: 'Limited lab time', text: 'Not every student gets hands-on time with real machines.' },
      { title: 'Cost and risk of equipment', text: 'Equipment is expensive to buy and easy to damage in untrained hands.' },
      { title: 'No remote practice', text: 'Remote learners have no access to a physical lab.' },
      { title: 'Lessons and grades in one place', text: 'Teachers need one place to set lessons, drills and grades.' },
    ],
    estimate: {
      cost: '$2,000 – $4,500',
      time: '3 – 5 weeks',
      note: 'The platform is still in development. This is an indicative estimate for a similar build in USD. Final scope and price are agreed after a short call.',
      includes: [
        'Training portal with courses, live sessions and student dashboard',
        'Interactive 3D drill-lab module',
        'Role-based accounts on Supabase',
        'Lesson pacing, assignments and grading',
        'Source code on GitHub',
      ],
    },
  },
];

// Finds the project page for a home project card, by id or by title.
export const detailForProject = (project) =>
  projectDetails.find((item) => item.id === project.id || item.title === project.title);

// Saved pages from the admin override the built-in pages. A missing field keeps its default.
export const mergeProjectPages = (saved) => {
  const savedPages = saved && typeof saved === 'object' ? saved : {};
  return projectDetails.map((base) => {
    const own = savedPages[base.id];
    if (!own || typeof own !== 'object') return base;
    return {
      ...base,
      ...own,
      estimate: { ...base.estimate, ...(own.estimate || {}) },
      components: Array.isArray(own.components) ? own.components : base.components,
      steps: Array.isArray(own.steps) ? own.steps : base.steps,
      problems: Array.isArray(own.problems) ? own.problems : base.problems,
      stack: Array.isArray(own.stack) ? own.stack : base.stack,
    };
  });
};
