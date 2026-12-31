import { createClient } from '@supabase/supabase-js';
import { allProjects } from '../src/data/projectsData.js';
import { allBlogs } from '../src/data/blogsData.js';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL || 'https://swfyalqcopygvzpvlfcl.supabase.co',
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_VL6vP56l4txXVIKAtztNQQ_QUCI8LTm'
);

const hero = {
  badge: 'Agentic Application Developer',
  title: 'I Build Working Apps with AI Agents',
  subtitle: 'I use AI coding agents and in-app assistants to ship real products: the Marketing ERP App, Drillab, DPIE Student Forum, MisAIAgent and Heart-Plus.',
  intro: 'Agentic application development with AI coding agents, in-app assistants, LLM tools with RAG, and AI on the edge.'
};

const skills = [
  {
    category: 'AI Coding Agents',
    items: ['Lovable', 'Claude Code', 'SKILL.md & AGENTS.md', 'Plan, Build, Verify Loop', 'Prompt Design', 'Code Review with AI']
  },
  {
    category: 'Agentic App Engineering',
    items: ['In-App Assistants', 'Tool Calling', 'RAG with Supabase', 'Groq LLM', 'Cloudflare Workers AI', 'Supabase Edge Functions', 'Rule-Based Assistants']
  },
  {
    category: 'Full-Stack Delivery',
    items: ['React / Vite', 'TypeScript', 'Supabase (Auth, RLS, Realtime)', 'PWA & Offline', 'Three.js / CesiumJS', 'Chart.js', 'SQL & Python']
  }
];

const services = [
  {
    title: 'Agent-Built Web App',
    tier: 'Offer A \u2022 Agentic Delivery',
    badge: 'Built with AI Agents',
    price: '$950 \u2013 $2,400',
    period: 'project-based',
    desc: 'A complete web app built with AI coding agents under my direction. I write the rules and the plan, check each step, and ship the result.',
    timeframe: 'Delivered in 7 to 14 business days',
    deliverables: [
      'Working app on a live URL: React / Vite frontend, Supabase database and login',
      'AI coding workflow with a written skill file, small steps and a check for each step',
      'Source code on your GitHub with a clear history and README',
      'SEO basics: sitemap, robots.txt and llms.txt'
    ],
    ctaText: 'Plan Your App',
    featured: true
  },
  {
    title: 'In-App Assistant with Tools & Actions',
    tier: 'Offer B \u2022 Assistant',
    badge: 'Assistant with Tools',
    price: '$700 \u2013 $1,800',
    period: 'project-based',
    desc: 'Add an assistant to your product or team app. It reads your data, sends alerts and runs actions from chat. I use rules or a large language model, whichever fits.',
    timeframe: 'Delivered in 1 to 2 weeks',
    deliverables: [
      'Assistant panel inside your app: questions, briefs, alerts and action buttons',
      'Tools that read your own data and run safe actions, such as mute, assign or open a record',
      'Honest design: rule-based when an LLM is not needed, with the limits written down'
    ],
    ctaText: 'Add an Assistant',
    featured: false
  },
  {
    title: 'LLM App with Grounded RAG',
    tier: 'Offer C \u2022 LLM & RAG',
    badge: 'Grounded Answers',
    price: '$1,200 \u2013 $2,800',
    period: 'project-based',
    desc: 'A search and question-answering app that answers only from your records. Built with edge functions, a search step and strict context limits.',
    timeframe: 'Delivered in 2 to 3 weeks',
    deliverables: [
      'Your rows or documents loaded into Supabase with a search index',
      'Grounded answers with sources and a clear "not in the records" fallback',
      'Edge functions, prompt limits and a test set to check answer quality'
    ],
    ctaText: 'Discuss Your LLM App',
    featured: false
  },
  {
    title: 'AI-Assisted Dashboard & Reporting',
    tier: 'Offer D \u2022 Data & BI Retainer',
    badge: 'Dedicated Partner',
    price: '$800 \u2013 $1,600',
    period: 'per month',
    desc: 'Ongoing dashboards, reporting automation and assistants on top of your data, with AI agents doing the heavy work under my review.',
    timeframe: 'Month-to-month flexibility \u2022 10-20 hrs/mo',
    deliverables: [
      'Executive KPI dashboard and monthly reports that refresh without manual work',
      'Assistant helpers: briefs, anomaly alerts and plain-language summaries',
      'Priority response on data questions and board or investor decks'
    ],
    ctaText: 'Explore Partnership',
    featured: false
  }
];

async function run() {
  const { data: auth, error: authErr } = await supabase.auth.signInWithPassword({
    email: 'nexabir@gmail.com',
    password: '1234567890'
  });
  if (authErr) {
    console.error('Auth failed:', authErr.message);
    process.exit(1);
  }
  console.log('Signed in as', auth.user.email);

  // 1. Hero
  const { data: heroRow } = await supabase.from('site_content').select('content').eq('id', 'hero').single();
  const newHero = { ...(heroRow?.content || {}), ...hero };
  let res = await supabase.from('site_content').upsert({ id: 'hero', content: newHero });
  console.log('hero:', res.error ? res.error.message : 'ok');

  // 2. Sections: keep every other key, replace skills, services, projects
  const { data: secRow, error: secErr } = await supabase.from('site_content').select('content').eq('id', 'sections').single();
  if (secErr) {
    console.error('sections read failed:', secErr.message);
    process.exit(1);
  }
  const sections = { ...(secRow.content || {}), skills, services, projects: allProjects };
  res = await supabase.from('site_content').upsert({ id: 'sections', content: sections });
  console.log('sections:', res.error ? res.error.message : 'ok');

  // 3. Contact
  res = await supabase.from('site_content').upsert({
    id: 'contact',
    content: {
      email: 'nexabir@gmail.com',
      calendly: 'https://calendly.com/nexabir',
      linkedin: 'https://bd.linkedin.com/in/md-abir-ul-islam',
      github: 'https://github.com/abir2022'
    }
  });
  console.log('contact:', res.error ? res.error.message : 'ok');

  // 4. Blogs (table columns: id, timestamp, title, snippet, content, image)
  const blogRows = allBlogs.map(b => ({
    id: b.id,
    timestamp: b.timestamp,
    title: b.title,
    snippet: b.snippet,
    content: b.content,
    image: b.image || null
  }));
  res = await supabase.from('blogs').upsert(blogRows);
  console.log('blogs (' + blogRows.length + '):', res.error ? res.error.message : 'ok');

  // 5. Verify
  const { data: check } = await supabase.from('site_content').select('id, content').in('id', ['hero', 'sections', 'contact']);
  for (const row of check || []) {
    if (row.id === 'hero') console.log('verify hero.badge:', row.content.badge, '| title:', row.content.title);
    if (row.id === 'sections') console.log('verify sections: skills', row.content.skills?.length, '| services', row.content.services?.length, '| projects', row.content.projects?.length, '| first:', row.content.projects?.[0]?.title);
    if (row.id === 'contact') console.log('verify contact:', JSON.stringify(row.content));
  }
  const { count } = await supabase.from('blogs').select('id', { count: 'exact', head: true });
  console.log('verify blogs count:', count);
}

run();
