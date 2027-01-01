import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, Briefcase } from 'lucide-react';

// Timeline runs from Jan 2020 to Jan 2027; a current role runs to the present.
const TIMELINE_START = 2020 * 12;
const TIMELINE_END = 2027 * 12;
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];

const monthIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

const barStyle = (job) => {
  if (!job.start) return { left: '0%', width: '0%' };
  const start = monthIndex(job.start);
  const end = job.end ? monthIndex(job.end) : TIMELINE_END;
  const total = TIMELINE_END - TIMELINE_START;
  return {
    left: `${((start - TIMELINE_START) / total) * 100}%`,
    width: `${((end - start) / total) * 100}%`,
  };
};

const ExperienceExplorer = ({ jobs = [] }) => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  if (!jobs.length) return null;
  const index = Math.min(active, jobs.length - 1);
  const job = jobs[index];
  const isCurrent = !job.end;

  const select = (index) => {
    const next = (index + jobs.length) % jobs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  // Arrow keys move between roles, as in a standard tab list.
  const onKeyDown = (event, index) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(index + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      select(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      select(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      select(jobs.length - 1);
    }
  };

  return (
    <div className="exp">
      <div className="exp-chips" aria-hidden="true">
        <span><Briefcase size={14} /> {jobs.length} roles</span>
        <span><Calendar size={14} /> 2020 to present</span>
        <span><MapPin size={14} /> Dhaka and Rajshahi</span>
      </div>

      <div className="exp-layout">
        {/* Timeline picker */}
        <div className="exp-timeline">
          <div className="exp-years" aria-hidden="true">
            {YEARS.map((y) => <span key={y}>{y}</span>)}
          </div>
          <div role="tablist" aria-label="Roles" className="exp-tabs">
            {jobs.map((item, i) => (
              <button
                key={`${item.role}-${item.org}`}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`exp-tab-${i}`}
                aria-selected={i === index}
                aria-controls="exp-panel"
                tabIndex={i === index ? 0 : -1}
                className={`exp-tab${i === index ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="exp-tab__org">{item.org}</span>
                <span className="exp-tab__rail">
                  <span className="exp-tab__bar" style={barStyle(item)} />
                </span>
                <span className="exp-tab__period">{item.period}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel. The key re-mounts it so the entrance animation replays on each change. */}
        <div
          key={index}
          id="exp-panel"
          role="tabpanel"
          aria-labelledby={`exp-tab-${index}`}
          className="exp-panel"
        >
          <div className="exp-panel__top">
            <span className="exp-panel__period">{job.period}</span>
            {isCurrent && <span className="exp-badge">Current</span>}
          </div>
          <h3 className="exp-panel__role">{job.role}</h3>
          <p className="exp-panel__meta">
            {job.org}{job.dept ? ` · ${job.dept}` : ''} · {job.location}
          </p>
          <ul className="exp-points">
            {job.points.map((point, i) => (
              <li key={point} style={{ animationDelay: `${i * 90}ms` }}>{point}</li>
            ))}
          </ul>

          <div className="exp-nav">
            <button type="button" className="exp-nav__btn" onClick={() => select(index - 1)} aria-label="Previous role">
              <ChevronLeft size={18} />
            </button>
            <span className="exp-nav__count">{index + 1} of {jobs.length}</span>
            <button type="button" className="exp-nav__btn" onClick={() => select(index + 1)} aria-label="Next role">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceExplorer;
