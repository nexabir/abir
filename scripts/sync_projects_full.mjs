// Push every project (with system architecture and proof) to Supabase.
// The flagship apps come first and are the only featured projects (Spotlight view).
import { createClient } from '@supabase/supabase-js';
import { allProjects } from '../src/data/projectsData.js';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL || 'https://swfyalqcopygvzpvlfcl.supabase.co',
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_VL6vP56l4txXVIKAtztNQQ_QUCI8LTm'
);

async function run() {
  const { error: authErr } = await supabase.auth.signInWithPassword({
    email: 'nexabir@gmail.com',
    password: '1234567890'
  });
  if (authErr) {
    console.error('Auth failed:', authErr.message);
    process.exit(1);
  }

  const { data: row, error: readErr } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', 'sections')
    .single();
  if (readErr) {
    console.error('sections read failed:', readErr.message);
    process.exit(1);
  }

  const { error: writeErr } = await supabase
    .from('site_content')
    .upsert({ id: 'sections', content: { ...row.content, projects: allProjects } });
  if (writeErr) {
    console.error('sections write failed:', writeErr.message);
    process.exit(1);
  }

  const featured = allProjects.filter(p => p.featured);
  const missingArch = allProjects.filter(p => !Array.isArray(p.architecture) || p.architecture.length === 0);
  const missingProof = allProjects.filter(p => !Array.isArray(p.proof) || p.proof.length === 0);

  console.log('projects written:', allProjects.length);
  console.log('featured (Spotlight order):', featured.map(p => `${p.title} [${p.status}]`).join(' | '));
  console.log('missing architecture:', missingArch.length ? missingArch.map(p => p.id).join(', ') : 'none');
  console.log('missing proof:', missingProof.length ? missingProof.map(p => p.id).join(', ') : 'none');
}

run();
