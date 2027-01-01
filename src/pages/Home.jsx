import {
  Download, Mail, ExternalLink, MapPin, GraduationCap, Award, BookOpen, Briefcase,
  Bot, Cpu, Database, BarChart3, Code, Sparkles, Target, ShieldCheck, Layers,
  Search, Rocket, LayoutDashboard,
} from 'lucide-react';
import './Home.css';
import { PROFILE, FACTS, PROJECTS, SKILLS, OFFERS, CLIENT_LOGOS } from '../data/profile';
import { CV } from '../data/cv';

const ICONS = {
  Bot, Cpu, Database, BarChart3, Code, Sparkles, Target, ShieldCheck, Layers,
  Briefcase, Rocket, LayoutDashboard, Search, GraduationCap, Award, MapPin,
};

const SKILL_ICONS = ['Database', 'BarChart3', 'Briefcase', 'Bot'];
const OFFER_ICONS = ['Rocket', 'Bot', 'LayoutDashboard'];
const FACT_ICONS = ['Briefcase', 'Award', 'GraduationCap', 'MapPin'];

// Timeline runs from Jan 2020 to Jan 2027; the current role runs to the present.
const TIMELINE_START = 2020 * 12;
const TIMELINE_END = 2027 * 12;
const monthIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const barStyle = (job) => {
  const start = monthIndex(job.start);
  const end = job.end ? monthIndex(job.end) : TIMELINE_END;
  const total = TIMELINE_END - TIMELINE_START;
  return {
    left: `${((start - TIMELINE_START) / total) * 100}%`,
    width: `${((end - start) / total) * 100}%`,
  };
};

const PROCESS = [
  { title: 'Set the goal', text: 'Define the problem, the data and the rules.' },
  { title: 'Agent builds', text: 'AI coding agents write the code in small steps.' },
  { title: 'I check each step', text: 'One check per step before moving on.' },
  { title: 'Ship', text: 'A working app on a live URL, with source code.' },
];

const Home = () => (
  <div className="home">
    {/* Hero */}
    <section id="top" className="home-hero">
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

      <div className="home-gantt" aria-label="Career timeline, 2020 to 2027">
        <div className="home-gantt__years">
          <span />
          <div className="home-gantt__ticks">
            {[2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027].map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
        </div>
        {CV.experience.map((job) => (
          <div key={`bar-${job.role}-${job.org}`} className="home-gantt__row">
            <span className="home-gantt__label">{job.org}</span>
            <div className="home-gantt__track">
              <span className="home-gantt__bar" style={barStyle(job)} title={job.period} />
            </div>
          </div>
        ))}
      </div>

      <div className="home-timeline">
        {CV.experience.map((job) => (
          <article key={`${job.role}-${job.org}`} className="home-card">
            <p className="home-card__period">{job.period}</p>
            <h3>{job.role}</h3>
            <p className="home-card__meta">{job.org}{job.dept ? ` · ${job.dept}` : ''} · {job.location}</p>
            <ul>
              {job.points.map((point, i) => <li key={i}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="home-grid-3">
        <article className="home-card">
          <span className="home-card__icon"><GraduationCap size={20} /></span>
          <h3>Education</h3>
          {CV.education.map((edu) => (
            <p key={edu.degree} className="home-card__meta">
              <strong>{edu.degree}</strong><br />{edu.org} · {edu.year}
            </p>
          ))}
        </article>
        <article className="home-card">
          <span className="home-card__icon"><Award size={20} /></span>
          <h3>Certifications and awards</h3>
          <ul>
            {[...CV.certifications, ...CV.awards].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="home-card">
          <span className="home-card__icon"><BookOpen size={20} /></span>
          <h3>Publication</h3>
          <p><strong>{CV.publication.title}</strong></p>
          <p className="home-card__meta">{CV.publication.venue} · {CV.publication.status}</p>
        </article>
      </div>
    </section>

    {/* Projects */}
    <section id="projects" className="home-section">
      <h2>Selected projects</h2>
      <p className="home-lead">Live apps and dashboards. Each links to the running app or the source code.</p>
      <div className="home-grid-3">
        {PROJECTS.map((project) => {
          const Icon = ICONS[project.icon] || Layers;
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
              </p>
            </article>
          );
        })}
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
              src={`/assets/clients/${encodeURIComponent(client.file)}`}
              alt={client.name}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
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

export default Home;
