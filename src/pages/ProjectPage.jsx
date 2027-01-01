import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, ExternalLink, FolderGit2, Mail,
  Layers, Wrench, Target, CheckCircle2, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { projectDetails } from '../data/projectDetails';
import { usePageHead, SITE_URL } from '../lib/seo';
import './Home.css';
import './ProjectPage.css';

const ProjectPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const i = projectDetails.findIndex((item) => item.id === slug);
  const p = projectDetails[i];
  const prev = i > 0 ? projectDetails[i - 1] : null;
  const next = i >= 0 && i < projectDetails.length - 1 ? projectDetails[i + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const url = p ? `${SITE_URL}/project/${p.id}/` : undefined;
  const jsonLd = p ? JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    description: p.summary,
    url,
    author: { '@type': 'Person', name: 'Md. Abir Ul Islam', url: SITE_URL },
    keywords: p.stack.join(', '),
  }) : undefined;
  usePageHead({
    title: p ? `${p.title} | Project Case Study | Md. Abir Ul Islam` : undefined,
    description: p?.summary,
    image: p?.image ? `${SITE_URL}${p.image}` : undefined,
    url,
    jsonLd,
  });

  if (!p) {
    return (
      <div className="home project-page">
        <div className="pp-missing">
          <h1>Project not found</h1>
          <p>This project page does not exist.</p>
          <button className="home-btn home-btn--primary" onClick={() => navigate('/#projects')}>
            <ArrowLeft size={16} /> Back to projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home project-page">
      <button className="pp-back" onClick={() => navigate('/#projects')}>
        <ArrowLeft size={16} /> Back to projects
      </button>

      <header className="pp-hero">
        <div className="pp-hero__copy">
          <p className="pp-badges">
            {p.status && <span className="pp-badge pp-badge--accent">{p.status}</span>}
            <span className="pp-badge">{p.category}</span>
          </p>
          <h1>{p.title}</h1>
          <p className="pp-lead">{p.summary}</p>
          <ul className="home-tags">
            {p.stack.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="home-actions pp-actions">
            {p.live && (
              <a className="home-btn home-btn--primary" href={p.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} /> Live app
              </a>
            )}
            {p.code && (
              <a className="home-btn" href={p.code} target="_blank" rel="noopener noreferrer">
                <FolderGit2 size={16} /> Code
              </a>
            )}
            <a
              className="home-btn"
              href={`mailto:nexabir@gmail.com?subject=${encodeURIComponent(`Project like ${p.title}`)}`}
            >
              <Mail size={16} /> Discuss a similar build
            </a>
          </div>
        </div>
        {p.image && (
          <figure className="pp-hero__media">
            <img src={p.image} alt={p.imageAlt || p.title} />
            {p.imageNote && <figcaption>{p.imageNote}</figcaption>}
          </figure>
        )}
      </header>

      <section className="home-section">
        <h2>Overview</h2>
        <p className="pp-text">{p.intro}</p>
      </section>

      <section className="home-section">
        <h2><Layers size={22} className="pp-h-icon" /> Components</h2>
        <div className="pp-grid">
          {p.components.map((c) => (
            <article key={c.name} className="home-card pp-card">
              <p className="home-card__period">{c.tech}</p>
              <h3>{c.name}</h3>
              <p>{c.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2><Wrench size={22} className="pp-h-icon" /> How it was made</h2>
        <p className="pp-text">{p.buildMethod}</p>
        <ol className="pp-steps">
          {p.steps.map((s, n) => (
            <li key={s.title}>
              <span className="pp-step__num">{n + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-section">
        <h2><Target size={22} className="pp-h-icon" /> Problems it solves</h2>
        <div className="pp-grid">
          {p.problems.map((item) => (
            <article key={item.title} className="home-card pp-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2><CheckCircle2 size={22} className="pp-h-icon" /> Estimated cost and time</h2>
        <div className="pp-estimate">
          <div className="pp-estimate__figures">
            <div className="pp-figure">
              <span className="pp-figure__label">Estimated cost</span>
              <span className="pp-figure__value">{p.estimate.cost}</span>
            </div>
            <div className="pp-figure">
              <span className="pp-figure__label">Estimated time</span>
              <span className="pp-figure__value">{p.estimate.time}</span>
            </div>
          </div>
          <p className="pp-estimate__note">{p.estimate.note}</p>
          <h3 className="home-subhead pp-includes__title">What the estimate includes</h3>
          <ul className="pp-includes">
            {p.estimate.includes.map((item) => (
              <li key={item}><CheckCircle2 size={16} /> {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <nav className="pp-nav" aria-label="More projects">
        {prev ? (
          <Link to={`/project/${prev.id}`} className="home-card pp-nav__link">
            <span className="pp-nav__dir"><ChevronLeft size={16} /> Previous project</span>
            <strong>{prev.title}</strong>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/project/${next.id}`} className="home-card pp-nav__link pp-nav__link--right">
            <span className="pp-nav__dir">Next project <ChevronRight size={16} /></span>
            <strong>{next.title}</strong>
          </Link>
        ) : <span />}
      </nav>

      <div className="pp-footer-cta">
        <Link to="/#projects" className="home-btn">
          <ArrowLeft size={16} /> All projects
        </Link>
        <a href="mailto:nexabir@gmail.com" className="home-btn home-btn--primary">
          <Mail size={16} /> Email me <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
};

export default ProjectPage;
