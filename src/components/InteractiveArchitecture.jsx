import React, { useState } from 'react';

// Clickable layer diagram for a project's system architecture.
// Tap a layer, or use Prev / Next to trace a request through the stack.
const InteractiveArchitecture = ({ layers, compact = false }) => {
  const safeLayers = Array.isArray(layers) ? layers : [];
  const [active, setActive] = useState(0);

  if (safeLayers.length === 0) return null;

  const currentIndex = active % safeLayers.length;
  const current = safeLayers[currentIndex];
  const go = (dir) => setActive((i) => (i + dir + safeLayers.length) % safeLayers.length);

  const chipStyle = (isActive) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: compact ? '0.35rem 0.7rem' : '0.5rem 0.9rem',
    borderRadius: '12px',
    border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-color)'}`,
    background: isActive ? 'var(--accent-glow)' : 'transparent',
    color: isActive ? 'var(--accent)' : 'var(--text-main)',
    fontSize: compact ? '0.76rem' : '0.85rem',
    fontWeight: isActive ? 700 : 500,
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  });

  const numStyle = (isActive) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: compact ? '16px' : '19px',
    height: compact ? '16px' : '19px',
    borderRadius: '50%',
    background: isActive ? 'var(--accent)' : 'var(--bg-panel)',
    color: isActive ? 'var(--bg-color)' : 'var(--text-muted)',
    fontSize: '0.68rem',
    fontWeight: 700,
    flexShrink: 0
  });

  return (
    <div>
      {/* Layer flow */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
        {safeLayers.map((layer, i) => (
          <React.Fragment key={i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === currentIndex}
              title={layer.tech}
              style={chipStyle(i === currentIndex)}
            >
              <span style={numStyle(i === currentIndex)}>{i + 1}</span>
              {layer.layer}
            </button>
            {i < safeLayers.length - 1 && (
              <span aria-hidden="true" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>→</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Active layer detail */}
      <div style={{
        marginTop: compact ? '0.75rem' : '1rem',
        padding: compact ? '0.85rem' : '1.15rem',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        background: 'var(--bg-panel)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
          <span style={{ fontSize: '0.72rem', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700 }}>
            {current.layer}
          </span>
          <span style={{ fontSize: '0.72rem', padding: '2px 9px', borderRadius: '10px', background: 'var(--accent-glow)', color: 'var(--accent)', fontWeight: 600 }}>
            {current.tech}
          </span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: compact ? '0.82rem' : '0.92rem', lineHeight: 1.55 }}>
          {current.detail}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '0.75rem' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Step {currentIndex + 1} of {safeLayers.length}
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              onClick={() => go(-1)}
              className="btn"
              style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '10px' }}
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="btn btn-primary"
              style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '10px' }}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveArchitecture;
