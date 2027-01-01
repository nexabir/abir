// Copy the blog categories from src/data/blogsData.js into Supabase.
// The blogs table has no category column, so categories live in
// site_content -> blog_categories: { "<blog id>": "<category>" }.
// The admin panel now edits this row. Run once to seed it.
import { createClient } from '@supabase/supabase-js';
import { allBlogs } from '../src/data/blogsData.js';
import { signInAdmin } from './_adminAuth.mjs';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL || 'https://swfyalqcopygvzpvlfcl.supabase.co',
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_VL6vP56l4txXVIKAtztNQQ_QUCI8LTm'
);

async function run() {
  await signInAdmin(supabase);

  const { data: row } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', 'blog_categories')
    .single();

  const next = { ...(row?.content || {}) };
  for (const b of allBlogs) {
    if (b.category && !next[String(b.id)]) next[String(b.id)] = b.category;
  }

  const { error } = await supabase
    .from('site_content')
    .upsert({ id: 'blog_categories', content: next });

  console.log('blog_categories:', error ? error.message : `ok (${Object.keys(next).length} posts)`);
}

run();
