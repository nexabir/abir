import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { detailForProject } from '../data/projectDetails';
import {
  Download, Mail, ExternalLink, MapPin, GraduationCap, Award, BookOpen, Briefcase,
  Bot, Cpu, Database, BarChart3, Code, Sparkles, Target, ShieldCheck, Layers,
  Search, Rocket, LayoutDashboard,
} from 'lucide-react';
import './Home.css';
import { useSiteContent } from '../lib/siteContent';
import ExperienceExplorer from '../components/ExperienceExplorer';

const ICONS = {
  Bot, Cpu, Database, BarChart3, Code, Sparkles, Target, ShieldCheck, Layers,
  Briefcase, Rocket, LayoutDashboard, Search, GraduationCap, Award, MapPin,
};

const SKILL_ICONS = ['Database', 'BarChart3', 'Briefcase', 'Bot'];
const OFFER_ICONS = ['Rocket', 'Bot', 'LayoutDashboard'];
const FACT_ICONS = ['Briefcase', 'Award', 'GraduationCap', 'MapPin'];

const formatDate = (ms) =>
  new Date(Number(ms)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Latest posts from Supabase. The list stays empty when Supabase is unavailable.
const useBlogPosts = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    Promise.all([
      supabase.from('blogs').select('id,title,snippet,image,timestamp').order('timestamp', { ascending: false }),
      supabase.from('site_content').select('content').eq('id', 'blog_categories').maybeSingle(),
    ]).then(([blogs, cats]) => {
      if (!alive || blogs.error) return;
      const map = cats.data?.content || {};
      setPosts((blogs.data || []).map((p) => ({ ...p, category: map[String(p.id)] || 'Blog' })));
    });
    return () => { alive = false; };
  }, []);
  return posts;
};

const Home = () => {
  const c = useSiteContent();
  const posts = useBlogPosts();
  const {
    profile: PROFILE, facts: FACTS, process: PROCESS, skills: SKILLS, projects: PROJECTS,
    offers: OFFERS, clients: CLIENT_LOGOS, experience, education, certifications, awards, publication,
  } = c;

  return (
  <div className="home">
    {/* Hero */}
    <section id="top" className="home-hero">
      <div className="home-hero__grid">
        <div className="home-hero__copy">
          <p className="home-eyebrow">
            <MapPin size={14} /> {PROFILE.location} · {PROFILE.availability}
          </p>
          <h1>{PROFILE.name}</h1>
          <p className="home-role">{PROFILE.headline}</p>
          <p className="home-intro">{PROFILE.intro}</p>
          <div className="home-actions">
            <a className="home-btn home-btn--primary" href={PROFILE.cvPath} download>
              <Download size={16} /> Download CV (PDF)
            </a>
            <a className="home-btn" href={`mailto:${PROFILE.email}`}>
              <Mail size={16} /> Email me
            </a>
            <a className="home-btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} /> LinkedIn
            </a>
          </div>
        </div>

        <figure className="home-portrait" aria-label="Portrait of Md. Abir Ul Islam">
          <div className="home-portrait__ring" aria-hidden="true" />
          <div className="home-portrait__arch">
            <img src={PROFILE.photo || '/assets/profile/abir.jpg'} alt="Md. Abir Ul Islam" />
          </div>
          <div className="home-portrait__roles" aria-hidden="true">
            <span>Analyst</span>
            <span>Strategic Planner</span>
            <span>AI Agent Builder</span>
          </div>
          <figcaption className="home-portrait__badge">
            <span className="home-portrait__dot" aria-hidden="true" /> Open to roles
          </figcaption>
        </figure>
      </div>

      <ol className="home-process" aria-label="How I build apps">
        {PROCESS.map((step, i) => (
          <li key={step.title} className="home-process__step">
            <span className="home-process__num">{i + 1}</span>
            <span className="home-process__title">{step.title}</span>
            <span className="home-process__text">{step.text}</span>
          </li>
        ))}
      </ol>
    </section>

    {/* Career objective */}
    <section className="home-objective" aria-label="Career objective">
      <span className="home-objective__label">Career objective</span>
      <p>{PROFILE.objective}</p>
    </section>

    {/* Quick facts */}
    <section className="home-facts" aria-label="Quick facts">
      {FACTS.map((fact, i) => {
        const Icon = ICONS[FACT_ICONS[i]] || Briefcase;
        return (
          <div key={fact.label} className="home-fact">
            <span className="home-fact__icon"><Icon size={18} /></span>
            <span className="home-fact__label">{fact.label}</span>
            <span className="home-fact__value">{fact.value}</span>
          </div>
        );
      })}
    </section>

    {/* Experience */}
    <section id="experience" className="home-section">
      <h2>Experience</h2>

      <ExperienceExplorer jobs={experience} />

      <div className="home-grid-3">
        <article className="home-card">
          <span className="home-card__icon"><GraduationCap size={20} /></span>
          <h3>Education</h3>
          {education.map((edu) => (
            <p key={edu.degree} className="home-card__meta">
              <strong>{edu.degree}</strong><br />{edu.org} · {edu.year}
            </p>
          ))}
        </article>
        <article className="home-card">
          <span className="home-card__icon"><Award size={20} /></span>
          <h3>Certifications and awards</h3>
          <ul>
            {[...certifications, ...awards].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="home-card">
          <span className="home-card__icon"><BookOpen size={20} /></span>
          <h3>Publication</h3>
          <p><strong>{publication.title}</strong></p>
          <p className="home-card__meta">{publication.venue} · {publication.status}</p>
        </article>
      </div>
    </section>

    {/* Skills */}
    <section id="skills" className="home-section">
      <h2>Skills</h2>
      <div className="home-grid-2">
        {SKILLS.map((group, i) => {
          const Icon = ICONS[SKILL_ICONS[i]] || Code;
          return (
            <article key={group.group} className="home-card">
              <div className="home-card__head">
                <span className="home-card__icon"><Icon size={20} /></span>
                <h3>{group.group}</h3>
              </div>
              <ul className="home-tags">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>

    {/* Projects */}
    <section id="projects" className="home-section">
      <h2>Selected projects</h2>
      <p className="home-lead">Systems I built with AI agents for real businesses and communities. Each links to the running app or the source code.</p>
      <div className="home-grid-3">
        {PROJECTS.map((project) => {
          const Icon = ICONS[project.icon] || Layers;
          const detail = detailForProject(project);
          return (
            <article key={project.title} className="home-card home-project">
              {project.image ? (
                <figure className="home-project__shot">
                  <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  {project.imageNote && <figcaption>{project.imageNote}</figcaption>}
                </figure>
              ) : (
                <div className="home-project__placeholder" aria-hidden="true">
                  <Icon size={36} />
                </div>
              )}
              {project.status && <p className="home-card__period">{project.status}</p>}
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="home-tags">
                {project.stack.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <p className="home-card__links">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    Live app <ExternalLink size={13} />
                  </a>
                )}
                {project.live && project.code && ' · '}
                {project.code && (
                  <a href={project.code} target="_blank" rel="noopener noreferrer">
                    Code <ExternalLink size={13} />
                  </a>
                )}
                {detail && (project.live || project.code) && ' · '}
                {detail && (
                  <Link to={`/project/${detail.id}`}>
                    Case study →
                  </Link>
                )}
              </p>
            </article>
          );
        })}
      </div>
    </section>

    {/* Work with me */}
    <section id="work" className="home-section">
      <h2>Work with me</h2>
      <p className="home-lead">Freelance and contract projects I can take on, scoped to your goal.</p>
      <div className="home-grid-3">
        {OFFERS.map((offer, i) => {
          const Icon = ICONS[OFFER_ICONS[i]] || Sparkles;
          return (
            <article key={offer.title} className="home-card">
              <span className="home-card__icon"><Icon size={20} /></span>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
              <p className="home-card__period">{offer.time}</p>
            </article>
          );
        })}
      </div>

      <h3 className="home-subhead">Clients and partners</h3>
      <div className="home-logos">
        {CLIENT_LOGOS.map((client) => (
          <figure key={client.name} className="home-logos__item">
            <img
              src={client.url || `/assets/clients/${encodeURIComponent(client.file)}`}
              alt={client.name}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>

    {/* Blog */}
    <section id="blog" className="home-section">
      <h2>Blog</h2>
      <p className="home-lead">Notes on analysis, strategy and building business systems with AI agents.</p>
      {posts.length === 0 ? (
        <p className="home-lead">New posts are on the way.</p>
      ) : (
        <div className="home-grid-3">
          {posts.map((post) => (
            <a key={post.id} className="home-card home-post" href={`/blog/${post.id}`}>
              {post.image && (
                <figure className="home-post__cover">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </figure>
              )}
              <p className="home-card__period">{post.category} · {formatDate(post.timestamp)}</p>
              <h3>{post.title}</h3>
              <p>{post.snippet}</p>
              <p className="home-card__links">Read the post →</p>
            </a>
          ))}
        </div>
      )}
    </section>

    {/* Contact */}
    <section id="contact" className="home-section home-contact">
      <h2>Contact</h2>
      <p className="home-lead">For interviews, project enquiries or a quick question, email is the fastest route.</p>
      <div className="home-actions">
        <a className="home-btn home-btn--primary" href={`mailto:${PROFILE.email}`}>
          <Mail size={16} /> {PROFILE.email}
        </a>
        <a className="home-btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} /> LinkedIn
        </a>
        <a className="home-btn" href={PROFILE.cvPath} download>
          <Download size={16} /> Download CV
        </a>
      </div>
    </section>
  </div>
  );
};

export default Home;
