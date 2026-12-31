import React, { useState } from 'react';
import { Send, Check, X, Search, RotateCcw, Bot } from 'lucide-react';

// Small hands-on demos for the flagship apps.
// Every demo uses SAMPLE DATA. It shows the flow of the real app, not live records.
const DEMO_IDS = ['marketing-erp-app', 'drillab', 'dpiex-student-forum', 'ignite-lab'];
export const hasDemo = (id) => DEMO_IDS.includes(id);

const tag = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase',
  color: 'var(--accent)', background: 'var(--accent-glow)',
  padding: '4px 10px', borderRadius: '20px', marginBottom: '0.7rem'
};
const card = {
  padding: '0.85rem 1rem', borderRadius: '12px',
  border: '1px solid var(--border-color)', background: 'var(--bg-color)'
};
const smallBtn = { borderRadius: '12px', padding: '0.45rem 0.9rem', fontSize: '0.8rem' };
const inputStyle = {
  width: '100%', padding: '0.6rem 0.9rem', borderRadius: '12px',
  border: '1px solid var(--border-color)', background: 'var(--bg-color)',
  color: 'var(--text-main)', fontSize: '0.9rem'
};
const noteStyle = { color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: '0.8rem' };

/* ---------- Marketing ERP App: MAYA assistant (rule-based) ---------- */
const MAYA_RULES = [
  { test: /(brief|morning|today)/, reply: 'Morning brief (sample): 3 tasks due today, 2 KPI entries need approval, and August revenue is 6% under plan.' },
  { test: /(kpi|score|target)/, reply: 'KPI snapshot (sample): 4 of 5 team KPIs are on track. "Dealer visits" is at 62% of the monthly target.' },
  { test: /(revenue|sales|mtd|month)/, reply: 'Monthly revenue (sample): July 41.2 lakh, August 38.7 lakh so far. The report closes on the 28th.' },
  { test: /(leave|policy|tour|claim)/, reply: 'Policy note (sample): tour expense claims need a bill copy within 7 days. The full text is in the sample document.' },
  { test: /(task|assign|remind)/, reply: 'Action done (sample): I opened a task called "Follow up with dealer" and assigned it to you.' }
];
const mayaAnswer = (text) => {
  const rule = MAYA_RULES.find((r) => r.test.test(text.toLowerCase()));
  return rule ? rule.reply : 'In this demo I answer from the sample records only. Try "Morning brief", "My KPI", "Monthly revenue" or "Leave policy".';
};

const MayaDemo = () => {
  const [input, setInput] = useState('');
  const [log, setLog] = useState([]);
  const ask = (text) => {
    const q = String(text || '').trim();
    if (!q) return;
    setLog((prev) => [...prev, { q, a: mayaAnswer(q) }]);
    setInput('');
  };
  const chips = ['Morning brief', 'My KPI', 'Monthly revenue', 'Leave policy'];
  return (
    <div>
      <span style={tag}><Bot size={13} /> Demo: MAYA assistant · sample data</span>
      <p style={noteStyle}>
        MAYA is rule-based. It matches keywords and does local math. It does not call an LLM. Type a question or tap a chip.
      </p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
        {chips.map((c) => (
          <button key={c} type="button" onClick={() => ask(c)} className="btn" style={{ ...smallBtn, borderRadius: '20px' }}>{c}</button>
        ))}
        {log.length > 0 && (
          <button type="button" onClick={() => setLog([])} className="btn" style={{ ...smallBtn, borderRadius: '20px' }}>
            <RotateCcw size={12} /> Clear
          </button>
        )}
      </div>
      {log.length > 0 && (
        <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '0.8rem', maxHeight: '220px', overflowY: 'auto' }}>
          {log.map((item, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ alignSelf: 'flex-end', fontSize: '0.85rem', padding: '6px 10px', borderRadius: '10px', background: 'var(--accent-glow)', color: 'var(--text-main)' }}>
                {item.q}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--accent)' }}>MAYA:</strong> {item.a}
              </div>
            </div>
          ))}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); ask(input); }} style={{ display: 'flex', gap: '8px' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask MAYA something..."
          style={{ ...inputStyle, flex: 1 }}
        />
        <button type="submit" className="btn btn-primary" style={smallBtn}><Send size={14} /> Ask</button>
      </form>
    </div>
  );
};

/* ---------- Drillab: sign-up approval from the admin panel ---------- */
const DRILLAB_PEOPLE = [
  { id: 1, name: 'Rafiul Hasan', program: 'Robotics 101', detail: 'Student · Batch 3' },
  { id: 2, name: 'Nusrat Jahan', program: 'AI Basics', detail: 'Student · Batch 3' },
  { id: 3, name: 'Tanvir Ahmed', program: '3D Design', detail: 'Student · Batch 4' }
];

const DrillabDemo = () => {
  const [people, setPeople] = useState(DRILLAB_PEOPLE.map((p) => ({ ...p, status: 'pending' })));
  const decide = (id, status) => setPeople((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  const approved = people.filter((p) => p.status === 'approved').length;
  const pending = people.filter((p) => p.status === 'pending').length;
  return (
    <div>
      <span style={tag}>Demo: admin sign-up approval · sample data</span>
      <p style={noteStyle}>
        This copies the sign-up approval flow of the Drillab admin panel. Approve or reject each request.
      </p>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.7rem' }}>
        Approved: <strong style={{ color: 'var(--accent)' }}>{approved}</strong> · Waiting: <strong>{pending}</strong>
      </div>
      <div style={{ display: 'grid', gap: '0.6rem' }}>
        {people.map((p) => (
          <div key={p.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{p.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.program} · {p.detail}</div>
            </div>
            {p.status === 'pending' ? (
              <div style={{ display: 'flex', gap: '6px' }}>
                <button type="button" onClick={() => decide(p.id, 'approved')} className="btn btn-primary" style={smallBtn}>
                  <Check size={14} /> Approve
                </button>
                <button type="button" onClick={() => decide(p.id, 'rejected')} className="btn" style={{ ...smallBtn, color: '#f87171' }}>
                  <X size={14} /> Reject
                </button>
              </div>
            ) : (
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: p.status === 'approved' ? 'var(--accent)' : '#f87171' }}>
                {p.status === 'approved' ? 'Approved' : 'Rejected'}
              </span>
            )}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPeople(DRILLAB_PEOPLE.map((p) => ({ ...p, status: 'pending' })))}
        className="btn"
        style={{ ...smallBtn, marginTop: '0.8rem' }}
      >
        <RotateCcw size={13} /> Reset
      </button>
    </div>
  );
};

/* ---------- DPIE Student Forum: verified member search ---------- */
const DPIE_ALUMNI = [
  { name: 'Md. Shahriar Kabir', batch: '2011', dept: 'Electrical', city: 'Dinajpur', skill: 'Power systems' },
  { name: 'Farzana Akter', batch: '2014', dept: 'Computer', city: 'Rangpur', skill: 'Web development' },
  { name: 'Rakibul Islam', batch: '2016', dept: 'Mechanical', city: 'Dinajpur', skill: 'Machine maintenance' },
  { name: 'Sumaiya Sultana', batch: '2018', dept: 'Electronics', city: 'Bogura', skill: 'Embedded systems' },
  { name: 'Abdullah Al Mamun', batch: '2014', dept: 'Civil', city: 'Rajshahi', skill: 'Site planning' },
  { name: 'Taslima Begum', batch: '2020', dept: 'Computer', city: 'Dinajpur', skill: 'Data entry and Excel' }
];
const DPIE_BATCHES = ['All batches', '2011', '2014', '2016', '2018', '2020'];

const DpieDemo = () => {
  const [batch, setBatch] = useState('All batches');
  const [query, setQuery] = useState('');
  const [sent, setSent] = useState([]);
  const q = query.trim().toLowerCase();
  const rows = DPIE_ALUMNI.filter((a) => (
    (batch === 'All batches' || a.batch === batch) &&
    (!q || [a.name, a.dept, a.city, a.skill].join(' ').toLowerCase().includes(q))
  ));
  const toggleRequest = (name) => setSent((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  return (
    <div>
      <span style={tag}><Search size={13} /> Demo: member directory · sample data</span>
      <p style={noteStyle}>
        Search the verified alumni directory by name, department, city or skill. Send a sample mentorship request.
      </p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Dinajpur, Computer, mentorship..."
          style={{ ...inputStyle, flex: '1 1 220px' }}
        />
      </div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
        {DPIE_BATCHES.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBatch(b)}
            className={`btn ${batch === b ? 'btn-primary' : ''}`}
            style={{ ...smallBtn, borderRadius: '20px', padding: '0.35rem 0.8rem' }}
          >
            {b}
          </button>
        ))}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
        {rows.length} of {DPIE_ALUMNI.length} verified members match
      </div>
      <div style={{ display: 'grid', gap: '0.6rem' }}>
        {rows.map((a) => (
          <div key={a.name} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{a.name} <span style={{ fontSize: '0.68rem', color: 'var(--accent)', fontWeight: 700, marginLeft: '6px' }}>✓ VERIFIED</span></div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{a.dept} · Batch {a.batch} · {a.city}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Mentor skill: {a.skill}</div>
            </div>
            <button
              type="button"
              onClick={() => toggleRequest(a.name)}
              className={`btn ${sent.includes(a.name) ? '' : 'btn-primary'}`}
              style={smallBtn}
            >
              {sent.includes(a.name) ? 'Request sent (demo)' : 'Request mentorship'}
            </button>
          </div>
        ))}
        {rows.length === 0 && (
          <div style={{ ...card, color: 'var(--text-muted)', fontSize: '0.88rem' }}>No member matches this search. Try another word.</div>
        )}
      </div>
    </div>
  );
};

/* ---------- Ignite Lab: drill-lab mini simulator (in development) ---------- */
const IGNITE_ORDER = ['Lock out the power', 'Remove the motor guard', 'Replace the worn bearing', 'Test the motor'];
const IGNITE_SHOWN = ['Replace the worn bearing', 'Test the motor', 'Lock out the power', 'Remove the motor guard'];

const IgniteDemo = () => {
  const [done, setDone] = useState([]);
  const [message, setMessage] = useState('Start the drill. Pick the first safe step.');
  const nextStep = IGNITE_ORDER[done.length];
  const click = (step) => {
    if (done.includes(step)) return;
    if (step === nextStep) {
      const next = [...done, step];
      setDone(next);
      setMessage(next.length === IGNITE_ORDER.length
        ? 'Drill complete. Safe order followed.'
        : 'Correct step. What comes next?');
    } else {
      setMessage(`Not yet. Do "${nextStep}" before "${step}".`);
    }
  };
  return (
    <div>
      <span style={tag}>Demo: 3D drill-lab logic · sample drill · in development</span>
      <p style={noteStyle}>
        This is the step logic of the Ignite Lab drill module. Tap the steps in the correct maintenance order.
      </p>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
        Progress: {done.length} of {IGNITE_ORDER.length} steps
      </div>
      <div style={{ height: '8px', borderRadius: '8px', background: 'var(--border-color)', overflow: 'hidden', marginBottom: '0.8rem' }}>
        <div style={{ height: '100%', width: `${(done.length / IGNITE_ORDER.length) * 100}%`, background: 'var(--accent)', transition: 'width 0.3s ease' }} />
      </div>
      <div style={{ display: 'grid', gap: '0.55rem' }}>
        {IGNITE_SHOWN.map((step) => {
          const isDone = done.includes(step);
          return (
            <button
              key={step}
              type="button"
              onClick={() => click(step)}
              disabled={isDone}
              style={{
                ...card,
                textAlign: 'left',
                cursor: isDone ? 'default' : 'pointer',
                borderColor: isDone ? 'var(--accent)' : 'var(--border-color)',
                color: isDone ? 'var(--accent)' : 'var(--text-main)',
                display: 'flex', alignItems: 'center', gap: '8px',
                fontSize: '0.9rem', fontWeight: isDone ? 700 : 500
              }}
            >
              <span>{isDone ? '✓' : '○'}</span> {step}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', marginTop: '0.8rem' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{message}</span>
        <button
          type="button"
          onClick={() => { setDone([]); setMessage('Start the drill. Pick the first safe step.'); }}
          className="btn"
          style={smallBtn}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>
    </div>
  );
};

const ProjectDemo = ({ projectId }) => {
  if (projectId === 'marketing-erp-app') return <MayaDemo />;
  if (projectId === 'drillab') return <DrillabDemo />;
  if (projectId === 'dpiex-student-forum') return <DpieDemo />;
  if (projectId === 'ignite-lab') return <IgniteDemo />;
  return null;
};

export default ProjectDemo;
