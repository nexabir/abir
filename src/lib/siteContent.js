import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import { PROFILE, FACTS, PROJECTS, SKILLS, OFFERS, CLIENT_LOGOS, PROCESS } from '../data/profile';
import { CV } from '../data/cv';

// The whole home page lives in one row of public.site_content (id = 'home').
// Anything missing from that row falls back to the defaults below, so the site
// still renders when Supabase is unreachable or the row has not been saved yet.
export const CONTENT_ID = 'home';
export const PROJECT_PAGES_ID = 'project_pages';

export const DEFAULT_CONTENT = {
  profile: { ...PROFILE, photo: '' },
  facts: FACTS,
  process: PROCESS,
  experience: CV.experience,
  education: CV.education,
  certifications: CV.certifications,
  awards: CV.awards,
  publication: CV.publication,
  skills: SKILLS,
  projects: PROJECTS,
  offers: OFFERS,
  clients: CLIENT_LOGOS,
};

const mergeContent = (saved) => {
  if (!saved || typeof saved !== 'object') return DEFAULT_CONTENT;
  const merged = { ...DEFAULT_CONTENT };
  for (const key of Object.keys(DEFAULT_CONTENT)) {
    if (saved[key] !== undefined && saved[key] !== null) {
      merged[key] = key === 'profile'
        ? { ...DEFAULT_CONTENT.profile, ...saved.profile }
        : saved[key];
    }
  }
  return merged;
};

export const fetchSiteContent = async () => {
  if (!supabase) return DEFAULT_CONTENT;
  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', CONTENT_ID)
    .maybeSingle();
  if (error) {
    console.warn('Using default site content:', error.message);
    return DEFAULT_CONTENT;
  }
  return mergeContent(data?.content);
};

export const saveSiteContent = async (content) => {
  if (!supabase) throw new Error('Supabase is not connected.');
  const { error } = await supabase
    .from('site_content')
    .upsert({ id: CONTENT_ID, content });
  if (error) throw error;
};

// Project pages live in one row of public.site_content (id = 'project_pages'),
// keyed by project id. Missing pages fall back to the built-in projectDetails.
export const fetchProjectPages = async () => {
  if (!supabase) return {};
  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', PROJECT_PAGES_ID)
    .maybeSingle();
  if (error) {
    console.warn('Using default project pages:', error.message);
    return {};
  }
  return data?.content && typeof data.content === 'object' ? data.content : {};
};

export const saveProjectPages = async (pages) => {
  if (!supabase) throw new Error('Supabase is not connected.');
  const { error } = await supabase
    .from('site_content')
    .upsert({ id: PROJECT_PAGES_ID, content: pages });
  if (error) throw error;
};

// Returns the home content. Starts with the defaults, then swaps in the saved version.
export const useSiteContent = () => {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  useEffect(() => {
    let alive = true;
    fetchSiteContent().then((c) => { if (alive) setContent(c); });
    return () => { alive = false; };
  }, []);
  return content;
};

// Uploads a photo or CV to the public "site-assets" bucket and returns its public URL.
// Run scripts/site_content_setup.sql once to create the bucket and its admin-only write policy.
export const uploadSiteAsset = async (file, folder = 'uploads') => {
  if (!supabase) throw new Error('Supabase is not connected.');
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${folder}/${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from('site-assets')
    .upload(path, file, { upsert: true, contentType: file.type || undefined });
  if (error) throw error;
  return supabase.storage.from('site-assets').getPublicUrl(path).data.publicUrl;
};
