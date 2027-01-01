import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Save, RotateCcw, Plus, Trash2, ArrowUp, ArrowDown, Upload, Eye, LogOut, Loader2,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import {
  DEFAULT_CONTENT, fetchSiteContent, saveSiteContent, uploadSiteAsset,
  fetchProjectPages, saveProjectPages,
} from '../lib/siteContent';
import { projectDetails, mergeProjectPages } from '../data/projectDetails';
import './Admin.css';

const SECTIONS = [
  { id: 'profile', label: 'Profile and photo' },
  { id: 'process', label: 'Hero process' },
  { id: 'facts', label: 'Quick facts' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'honours', label: 'Certifications and awards' },
  { id: 'publication', label: 'Publication' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'project-pages', label: 'Project pages' },
  { id: 'offers', label: 'Work with me' },
  { id: 'clients', label: 'Client logos' },
];

const ICON_CHOICES = ['', 'Bot', 'Cpu', 'Database', 'BarChart3', 'Code', 'Sparkles', 'Target', 'ShieldCheck', 'Layers', 'Briefcase', 'Rocket', 'LayoutDashboard', 'Search'];

const BLANK = {
  process: { title: 'New step', text: '' },
  facts: { label: 'New fact', value: '' },
  experience: { role: 'New role', org: '', dept: '', location: '', period: '', start: '', end: null, points: [''] },
  education: { degree: 'New degree', org: '', year: '' },
  publication: { title: '', venue: '', status: '' },
  skills: { group: 'New group', items: [''] },
  projects: { title: 'New project', status: '', summary: '', stack: [''], live: '', code: '', image: '', imageAlt: '', imageNote: '', icon: '' },
  offers: { title: 'New offer', text: '', time: '' },
  clients: { name: 'New client', file: '', url: '' },
};

// Removes blank lines and trims text before saving, so the public page never shows empty items.
const clean = (value) => {
  if (Array.isArray(value)) {
    return value
      .filter((item) => !(typeof item === 'string' && item.trim() === ''))
      .map(clean);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]));
  }
  if (typeof value === 'string') return value.trim();
  return value;
};

const Field = ({ label, value, onChange, multiline = false, type = 'text', placeholder, hint }) => (
  <label className="adm-field">
    <span className="adm-label">{label}</span>
    {multiline ? (
      <textarea rows={4} value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    ) : (
      <input type={type} value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    )}
    {hint && <span className="adm-hint">{hint}</span>}
  </label>
);

// Lines-as-list: one item per line in a textarea.
const linesOf = (list) => (list || []).join('\n');
const listFromLines = (text) => text.split('\n');

const ListEditor = ({ items, onChange, blank, addLabel, titleOf, renderFields }) => {
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const patch = (i, values) => onChange(items.map((item, idx) => (idx === i ? { ...item, ...values } : item)));
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));

  return (
    <div className="adm-list">
      {items.map((item, i) => (
        <div className="adm-card" key={i}>
          <div className="adm-card__bar">
            <span className="adm-card__title">
              <span className="adm-card__num">{String(i + 1).padStart(2, '0')}</span> {titleOf(item)}
            </span>
            <div className="adm-card__tools">
              <button type="button" onClick={() => move(i, -1)} aria-label="Move up" disabled={i === 0}><ArrowUp size={15} /></button>
              <button type="button" onClick={() => move(i, 1)} aria-label="Move down" disabled={i === items.length - 1}><ArrowDown size={15} /></button>
              <button type="button" onClick={() => remove(i)} aria-label="Remove" className="adm-danger"><Trash2 size={15} /></button>
            </div>
          </div>
          <div className="adm-grid">
            {renderFields(item, (values) => patch(i, values), i)}
          </div>
        </div>
      ))}
      <button type="button" className="adm-add" onClick={() => onChange([...items, { ...blank }])}>
        <Plus size={16} /> {addLabel}
      </button>
    </div>
  );
};

const SectionBody = ({ id, c, setKey, setProfile, onUpload, uploading }) => {
  const p = c.profile;

  if (id === 'profile') {
    return (
      <div className="adm-grid">
        <Field label="Name" value={p.name} onChange={(v) => setProfile('name', v)} />
        <Field label="Headline" value={p.headline} onChange={(v) => setProfile('headline', v)} hint="Shown under your name. Separate roles with ·" />
        <Field label="Intro" multiline value={p.intro} onChange={(v) => setProfile('intro', v)} />
        <Field label="Career objective" multiline value={p.objective} onChange={(v) => setProfile('objective', v)} />
        <Field label="Location" value={p.location} onChange={(v) => setProfile('location', v)} />
        <Field label="Availability" value={p.availability} onChange={(v) => setProfile('availability', v)} />
        <Field label="Email" type="email" value={p.email} onChange={(v) => setProfile('email', v)} />
        <Field label="LinkedIn URL" value={p.linkedin} onChange={(v) => setProfile('linkedin', v)} />

        <div className="adm-asset">
          <div className="adm-asset__preview">
            {p.photo ? <img src={p.photo} alt="" /> : <span>Default photo</span>}
          </div>
          <div className="adm-asset__fields">
            <Field label="Photo URL" value={p.photo} onChange={(v) => setProfile('photo', v)} hint="Leave blank to use the built-in photo." />
            <label className="adm-btn">
              {uploading === 'photo' ? <Loader2 size={16} className="adm-spin" /> : <Upload size={16} />}
              {uploading === 'photo' ? 'Uploading…' : 'Upload new photo'}
              <input type="file" accept="image/*" hidden disabled={!!uploading}
                onChange={(e) => e.target.files[0] && onUpload(e.target.files[0], 'photo')} />
            </label>
          </div>
        </div>

        <div className="adm-asset">
          <div className="adm-asset__preview adm-asset__preview--doc">CV</div>
          <div className="adm-asset__fields">
            <Field label="CV link" value={p.cvPath} onChange={(v) => setProfile('cvPath', v)} hint="Path like /CV.pdf, or a full link after an upload." />
            <label className="adm-btn">
              {uploading === 'cv' ? <Loader2 size={16} className="adm-spin" /> : <Upload size={16} />}
              {uploading === 'cv' ? 'Uploading…' : 'Upload new CV (PDF)'}
              <input type="file" accept="application/pdf" hidden disabled={!!uploading}
                onChange={(e) => e.target.files[0] && onUpload(e.target.files[0], 'cv')} />
            </label>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'process') {
    return (
      <ListEditor items={c.process} onChange={(v) => setKey('process', v)} blank={BLANK.process} addLabel="Add step"
        titleOf={(it) => it.title}
        renderFields={(it, set) => (
          <>
            <Field label="Title" value={it.title} onChange={(v) => set({ title: v })} />
            <Field label="Description" value={it.text} onChange={(v) => set({ text: v })} />
          </>
        )} />
    );
  }

  if (id === 'facts') {
    return (
      <ListEditor items={c.facts} onChange={(v) => setKey('facts', v)} blank={BLANK.facts} addLabel="Add fact"
        titleOf={(it) => it.label}
        renderFields={(it, set) => (
          <>
            <Field label="Label" value={it.label} onChange={(v) => set({ label: v })} />
            <Field label="Value" value={it.value} onChange={(v) => set({ value: v })} />
          </>
        )} />
    );
  }

  if (id === 'experience') {
    return (
      <ListEditor items={c.experience} onChange={(v) => setKey('experience', v)} blank={BLANK.experience} addLabel="Add role"
        titleOf={(it) => `${it.role} · ${it.org}`}
        renderFields={(it, set) => (
          <>
            <Field label="Role" value={it.role} onChange={(v) => set({ role: v })} />
            <Field label="Organisation" value={it.org} onChange={(v) => set({ org: v })} />
            <Field label="Department" value={it.dept} onChange={(v) => set({ dept: v })} />
            <Field label="Location" value={it.location} onChange={(v) => set({ location: v })} />
            <Field label="Period label" value={it.period} onChange={(v) => set({ period: v })} placeholder="Dec 2025 – Aug 2026" />
            <Field label="Start month" type="month" value={it.start} onChange={(v) => set({ start: v })} />
            <Field label="End month" type="month" value={it.end || ''} onChange={(v) => set({ end: v || null })} hint="Leave empty for a current role." />
            <Field label="Achievements (one per line)" multiline value={linesOf(it.points)} onChange={(v) => set({ points: listFromLines(v) })} />
          </>
        )} />
    );
  }

  if (id === 'education') {
    return (
      <ListEditor items={c.education} onChange={(v) => setKey('education', v)} blank={BLANK.education} addLabel="Add degree"
        titleOf={(it) => it.degree}
        renderFields={(it, set) => (
          <>
            <Field label="Degree" value={it.degree} onChange={(v) => set({ degree: v })} />
            <Field label="Institution" value={it.org} onChange={(v) => set({ org: v })} />
            <Field label="Year" value={it.year} onChange={(v) => set({ year: v })} />
          </>
        )} />
    );
  }

  if (id === 'honours') {
    return (
      <div className="adm-grid">
        <Field label="Certifications (one per line)" multiline value={linesOf(c.certifications)} onChange={(v) => setKey('certifications', listFromLines(v))} />
        <Field label="Awards (one per line)" multiline value={linesOf(c.awards)} onChange={(v) => setKey('awards', listFromLines(v))} />
      </div>
    );
  }

  if (id === 'publication') {
    const pub = c.publication;
    const setPub = (key, value) => setKey('publication', { ...pub, [key]: value });
    return (
      <div className="adm-grid">
        <Field label="Title" value={pub.title} onChange={(v) => setPub('title', v)} />
        <Field label="Venue" value={pub.venue} onChange={(v) => setPub('venue', v)} />
        <Field label="Status" value={pub.status} onChange={(v) => setPub('status', v)} />
      </div>
    );
  }

  if (id === 'skills') {
    return (
      <ListEditor items={c.skills} onChange={(v) => setKey('skills', v)} blank={BLANK.skills} addLabel="Add skill group"
        titleOf={(it) => it.group}
        renderFields={(it, set) => (
          <>
            <Field label="Group" value={it.group} onChange={(v) => set({ group: v })} />
            <Field label="Skills (one per line)" multiline value={linesOf(it.items)} onChange={(v) => set({ items: listFromLines(v) })} />
          </>
        )} />
    );
  }

  if (id === 'projects') {
    return (
      <ListEditor items={c.projects} onChange={(v) => setKey('projects', v)} blank={BLANK.projects} addLabel="Add project"
        titleOf={(it) => it.title}
        renderFields={(it, set) => (
          <>
            <Field label="Title" value={it.title} onChange={(v) => set({ title: v })} />
            <Field label="Status (optional)" value={it.status} onChange={(v) => set({ status: v })} placeholder="In development" />
            <Field label="Summary" multiline value={it.summary} onChange={(v) => set({ summary: v })} />
            <Field label="Tags (one per line)" multiline value={linesOf(it.stack)} onChange={(v) => set({ stack: listFromLines(v) })} />
            <Field label="Live link" value={it.live} onChange={(v) => set({ live: v })} />
            <Field label="Code link" value={it.code} onChange={(v) => set({ code: v })} />
            <Field label="Screenshot URL" value={it.image} onChange={(v) => set({ image: v })} hint="Leave empty to show an icon instead." />
            <Field label="Screenshot description" value={it.imageAlt} onChange={(v) => set({ imageAlt: v })} />
            <Field label="Screenshot note" value={it.imageNote} onChange={(v) => set({ imageNote: v })} placeholder="Uses synthetic demo data" />
            <label className="adm-field">
              <span className="adm-label">Icon (used when there is no screenshot)</span>
              <select value={it.icon || ''} onChange={(e) => set({ icon: e.target.value })}>
                {ICON_CHOICES.map((name) => <option key={name} value={name}>{name || 'Default'}</option>)}
              </select>
            </label>
          </>
        )} />
    );
  }

  if (id === 'offers') {
    return (
      <ListEditor items={c.offers} onChange={(v) => setKey('offers', v)} blank={BLANK.offers} addLabel="Add offer"
        titleOf={(it) => it.title}
        renderFields={(it, set) => (
          <>
            <Field label="Title" value={it.title} onChange={(v) => set({ title: v })} />
            <Field label="Timeframe" value={it.time} onChange={(v) => set({ time: v })} />
            <Field label="Description" multiline value={it.text} onChange={(v) => set({ text: v })} />
          </>
        )} />
    );
  }

  if (id === 'clients') {
    return (
      <ListEditor items={c.clients} onChange={(v) => setKey('clients', v)} blank={BLANK.clients} addLabel="Add client"
        titleOf={(it) => it.name}
        renderFields={(it, set) => (
          <>
            <Field label="Name" value={it.name} onChange={(v) => set({ name: v })} />
            <Field label="Logo file" value={it.file} onChange={(v) => set({ file: v })} hint="File name in public/assets/clients." />
            <Field label="Logo URL (optional)" value={it.url} onChange={(v) => set({ url: v })} hint="Full link. Overrides the file above." />
          </>
        )} />
    );
  }

  return null;
};

// Image field with a URL input and an upload button.
const ImagePicker = ({ label, value, onChange, onUpload, uploading, uploadKey }) => (
  <div className="adm-image">
    <div className="adm-image__preview">
      {value ? <img src={value} alt="" /> : <span>No image</span>}
    </div>
    <div className="adm-image__fields">
      <Field label={`${label} URL`} value={value || ''} onChange={onChange} hint="Paste a link, or upload a file below." />
      <label className="adm-btn">
        {uploading === uploadKey ? <Loader2 size={16} className="adm-spin" /> : <Upload size={16} />}
        {uploading === uploadKey ? 'Uploading…' : `Upload ${label.toLowerCase()}`}
        <input type="file" accept="image/*" hidden disabled={!!uploading}
          onChange={(e) => { const file = e.target.files[0]; e.target.value = ''; if (file) onUpload(file, uploadKey, onChange); }} />
      </label>
    </div>
  </div>
);

const PAGE_BLANKS = {
  components: { name: 'New component', tech: '', detail: '', image: '', imageAlt: '', imageNote: '' },
  steps: { title: 'New step', text: '', image: '', imageAlt: '', imageNote: '' },
  problems: { title: 'New problem', text: '', image: '', imageAlt: '', imageNote: '' },
};

const ProjectPagesEditor = ({ pages, pageId, setPageId, onChange, onUpload, uploading }) => {
  const p = pages.find((item) => item.id === pageId) || pages[0];
  if (!p) return null;
  const set = (key, value) => onChange(p.id, { ...p, [key]: value });
  const setEstimate = (key, value) => set('estimate', { ...p.estimate, [key]: value });

  return (
    <div className="adm-pages">
      <div className="adm-pagetabs">
        {pages.map((item) => (
          <button key={item.id} type="button" className={item.id === p.id ? 'is-active' : ''} onClick={() => setPageId(item.id)}>
            {item.title}
          </button>
        ))}
      </div>
      <p className="adm-hint">Changes go live after you press Save. Add an image to the hero, a component, a step or a problem to show it on the project page.</p>

      <div className="adm-grid">
        <Field label="Title" value={p.title} onChange={(v) => set('title', v)} />
        <Field label="Category" value={p.category} onChange={(v) => set('category', v)} />
        <Field label="Status" value={p.status} onChange={(v) => set('status', v)} placeholder="Live, In development, or leave empty" />
        <Field label="Live link" value={p.live || ''} onChange={(v) => set('live', v)} />
        <Field label="Code link" value={p.code || ''} onChange={(v) => set('code', v)} />
        <Field label="Summary" multiline value={p.summary} onChange={(v) => set('summary', v)} />
        <Field label="Overview" multiline value={p.intro} onChange={(v) => set('intro', v)} />
        <Field label="How it was made" multiline value={p.buildMethod} onChange={(v) => set('buildMethod', v)} />
        <Field label="Tech tags (one per line)" multiline value={linesOf(p.stack)} onChange={(v) => set('stack', listFromLines(v))} />
      </div>

      <ImagePicker label="Hero image" value={p.image} onChange={(v) => set('image', v)} uploadKey={`hero-${p.id}`} onUpload={onUpload} uploading={uploading} />
      <div className="adm-grid">
        <Field label="Hero image description" value={p.imageAlt || ''} onChange={(v) => set('imageAlt', v)} />
        <Field label="Hero image note" value={p.imageNote || ''} onChange={(v) => set('imageNote', v)} placeholder="Uses synthetic demo data" />
      </div>

      <h3 className="adm-subhead">Components</h3>
      <ListEditor items={p.components || []} onChange={(v) => set('components', v)} blank={PAGE_BLANKS.components} addLabel="Add component"
        titleOf={(it) => it.name}
        renderFields={(it, setItem, idx) => (
          <>
            <Field label="Name" value={it.name} onChange={(v) => setItem({ name: v })} />
            <Field label="Tech" value={it.tech} onChange={(v) => setItem({ tech: v })} />
            <Field label="Description" multiline value={it.detail} onChange={(v) => setItem({ detail: v })} />
            <ImagePicker label="Image" value={it.image} onChange={(v) => setItem({ image: v })} uploadKey={`comp-${p.id}-${idx}`} onUpload={onUpload} uploading={uploading} />
            <Field label="Image description" value={it.imageAlt || ''} onChange={(v) => setItem({ imageAlt: v })} />
            <Field label="Image note" value={it.imageNote || ''} onChange={(v) => setItem({ imageNote: v })} />
          </>
        )} />

      <h3 className="adm-subhead">How it was made (steps)</h3>
      <ListEditor items={p.steps || []} onChange={(v) => set('steps', v)} blank={PAGE_BLANKS.steps} addLabel="Add step"
        titleOf={(it) => it.title}
        renderFields={(it, setItem, idx) => (
          <>
            <Field label="Title" value={it.title} onChange={(v) => setItem({ title: v })} />
            <Field label="Text" multiline value={it.text} onChange={(v) => setItem({ text: v })} />
            <ImagePicker label="Image" value={it.image} onChange={(v) => setItem({ image: v })} uploadKey={`step-${p.id}-${idx}`} onUpload={onUpload} uploading={uploading} />
            <Field label="Image description" value={it.imageAlt || ''} onChange={(v) => setItem({ imageAlt: v })} />
            <Field label="Image note" value={it.imageNote || ''} onChange={(v) => setItem({ imageNote: v })} />
          </>
        )} />

      <h3 className="adm-subhead">Problems it solves</h3>
      <ListEditor items={p.problems || []} onChange={(v) => set('problems', v)} blank={PAGE_BLANKS.problems} addLabel="Add problem"
        titleOf={(it) => it.title}
        renderFields={(it, setItem, idx) => (
          <>
            <Field label="Title" value={it.title} onChange={(v) => setItem({ title: v })} />
            <Field label="Text" multiline value={it.text} onChange={(v) => setItem({ text: v })} />
            <ImagePicker label="Image" value={it.image} onChange={(v) => setItem({ image: v })} uploadKey={`problem-${p.id}-${idx}`} onUpload={onUpload} uploading={uploading} />
            <Field label="Image description" value={it.imageAlt || ''} onChange={(v) => setItem({ imageAlt: v })} />
            <Field label="Image note" value={it.imageNote || ''} onChange={(v) => setItem({ imageNote: v })} />
          </>
        )} />

      <h3 className="adm-subhead">Estimated cost and time</h3>
      <div className="adm-grid">
        <Field label="Estimated cost" value={p.estimate?.cost || ''} onChange={(v) => setEstimate('cost', v)} />
        <Field label="Estimated time" value={p.estimate?.time || ''} onChange={(v) => setEstimate('time', v)} />
        <Field label="Estimate note" multiline value={p.estimate?.note || ''} onChange={(v) => setEstimate('note', v)} />
        <Field label="What the estimate includes (one per line)" multiline value={linesOf(p.estimate?.includes)} onChange={(v) => setEstimate('includes', listFromLines(v))} />
      </div>
    </div>
  );
};

const Admin = () => {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [pages, setPages] = useState(projectDetails);
  const [pageId, setPageId] = useState(projectDetails[0].id);
  const [active, setActive] = useState('profile');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pagesSaving, setPagesSaving] = useState(false);
  const [uploading, setUploading] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [pagesDirty, setPagesDirty] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all([fetchSiteContent(), fetchProjectPages()])
      .then(([c, savedPages]) => {
        if (!alive) return;
        setContent(c);
        setPages(mergeProjectPages(savedPages));
      })
      .catch((e) => { if (alive) setStatus({ type: 'error', text: `Could not load content: ${e.message}` }); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const setKey = (key, value) => {
    setContent((c) => ({ ...c, [key]: value }));
    setDirty(true);
  };
  const setProfile = (key, value) => {
    setContent((c) => ({ ...c, profile: { ...c.profile, [key]: value } }));
    setDirty(true);
  };

  const save = async () => {
    setSaving(true);
    setStatus(null);
    const cleaned = clean(content);
    try {
      await saveSiteContent(cleaned);
      setContent(cleaned);
      setDirty(false);
      setStatus({ type: 'ok', text: 'Saved. The home page now shows these changes.' });
    } catch (e) {
      setStatus({ type: 'error', text: `Save failed: ${e.message}` });
    } finally {
      setSaving(false);
    }
  };

  const resetDefaults = () => {
    if (!window.confirm('Reset every section to the built-in defaults? Nothing is saved until you press Save.')) return;
    setContent(DEFAULT_CONTENT);
    setDirty(true);
  };

  const changePage = (id, next) => {
    setPages((list) => list.map((item) => (item.id === id ? next : item)));
    setPagesDirty(true);
  };

  const savePages = async () => {
    setPagesSaving(true);
    setStatus(null);
    const cleaned = clean(pages);
    const map = Object.fromEntries(cleaned.map((p) => [p.id, p]));
    try {
      await saveProjectPages(map);
      setPages(cleaned);
      setPagesDirty(false);
      setStatus({ type: 'ok', text: 'Saved. The project pages now show these changes.' });
    } catch (e) {
      setStatus({ type: 'error', text: `Save failed: ${e.message}` });
    } finally {
      setPagesSaving(false);
    }
  };

  const resetPage = () => {
    const base = projectDetails.find((item) => item.id === pageId);
    if (!base) return;
    if (!window.confirm(`Reset "${base.title}" to the built-in content? Nothing is saved until you press Save.`)) return;
    setPages((list) => list.map((item) => (item.id === pageId ? base : item)));
    setPagesDirty(true);
  };

  const uploadImage = async (file, kind, apply) => {
    setUploading(kind);
    setStatus(null);
    try {
      const url = await uploadSiteAsset(file, 'projects');
      apply(url);
      setStatus({ type: 'ok', text: 'Image uploaded. Press Save to publish it.' });
    } catch (e) {
      setStatus({
        type: 'error',
        text: `Upload failed: ${e.message}. Run scripts/site_content_setup.sql once in Supabase, then try again.`,
      });
    } finally {
      setUploading(null);
    }
  };

  const upload = async (file, kind) => {
    setUploading(kind);
    setStatus(null);
    try {
      const url = await uploadSiteAsset(file, kind === 'cv' ? 'cv' : 'photos');
      if (kind === 'photo') setProfile('photo', url);
      else setProfile('cvPath', url);
      setStatus({ type: 'ok', text: 'Uploaded. Press Save to publish it.' });
    } catch (e) {
      setStatus({
        type: 'error',
        text: `Upload failed: ${e.message}. Run scripts/site_content_setup.sql once in Supabase, then try again.`,
      });
    } finally {
      setUploading(null);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const current = SECTIONS.find((s) => s.id === active) || SECTIONS[0];

  return (
    <div className="adm">
      <header className="adm-top">
        <div>
          <p className="adm-kicker">Control panel</p>
          <h1>Site content</h1>
        </div>
        <div className="adm-top__actions">
          <Link className="adm-btn adm-btn--ghost" to="/" target="_blank"><Eye size={16} /> View site</Link>
          <Link className="adm-btn adm-btn--ghost" to="/admin/blogs">Blogs and projects</Link>
          <button type="button" className="adm-btn adm-btn--ghost" onClick={signOut}><LogOut size={16} /> Sign out</button>
        </div>
      </header>

      {status && <div className={`adm-status adm-status--${status.type}`} role="status">{status.text}</div>}

      {loading ? (
        <div className="adm-loading"><Loader2 size={20} className="adm-spin" /> Loading content…</div>
      ) : (
        <div className="adm-body">
          <nav className="adm-nav" aria-label="Sections">
            {SECTIONS.map((s) => (
              <button key={s.id} type="button" className={s.id === active ? 'is-active' : ''} onClick={() => setActive(s.id)}>
                {s.label}
              </button>
            ))}
          </nav>

          <section className="adm-main">
            <div className="adm-main__head">
              <h2>{current.label}</h2>
              {active === 'project-pages' ? (
                <span className={pagesDirty ? 'adm-dirty' : 'adm-clean'}>{pagesDirty ? 'Unsaved changes' : 'All changes saved'}</span>
              ) : (
                <span className={dirty ? 'adm-dirty' : 'adm-clean'}>{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
              )}
            </div>

            {active === 'project-pages' ? (
              <>
                <ProjectPagesEditor pages={pages} pageId={pageId} setPageId={setPageId} onChange={changePage}
                  onUpload={uploadImage} uploading={uploading} />
                <div className="adm-savebar">
                  <button type="button" className="adm-btn adm-btn--ghost" onClick={resetPage}>
                    <RotateCcw size={16} /> Reset this page
                  </button>
                  <button type="button" className="adm-btn adm-btn--primary" onClick={savePages} disabled={pagesSaving || !pagesDirty}>
                    {pagesSaving ? <Loader2 size={16} className="adm-spin" /> : <Save size={16} />}
                    {pagesSaving ? 'Saving…' : 'Save project pages'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <SectionBody id={current.id} c={content} setKey={setKey} setProfile={setProfile}
                  onUpload={upload} uploading={uploading} />

                <div className="adm-savebar">
                  <button type="button" className="adm-btn adm-btn--ghost" onClick={resetDefaults}>
                    <RotateCcw size={16} /> Reset to defaults
                  </button>
                  <button type="button" className="adm-btn adm-btn--primary" onClick={save} disabled={saving || !dirty}>
                    {saving ? <Loader2 size={16} className="adm-spin" /> : <Save size={16} />}
                    {saving ? 'Saving…' : 'Save changes'}
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default Admin;
