import React from 'react';

export default function OptimizedSchedule({ schedule }) {
    // Safely extract arrays to prevent rendering errors on initial load or empty dockets
    const scheduled = schedule?.prioritizedCases || [];
    const delegated = schedule?.delegatedCases || [];
    const hasContent = scheduled.length > 0 || delegated.length > 0;

    // UX Helper: Converts algorithmic arrays like into "Hours 1 - 3"
    const formatSlots = (slots) => {
        if (!slots || slots.length === 0) return 'Unassigned';
        if (slots.length === 1) return `Hour ${slots}`;
        return `Hours ${slots} - ${slots[slots.length - 1]}`;
    };

    return (
        <div className="card">
            <h2>Optimized Workflow</h2>

            {hasContent ? (
                <div className="scroll-area">

                    {/* ==========================================
              1. ALGORITHM STATUS BANNER
              ========================================== */}
                    <div
                        className="list-item"
                        style={{
                            borderLeft: '4px solid var(--accent-color)',
                            background: 'var(--item-hover-bg)',
                            marginBottom: '1.5rem',
                            cursor: 'default'
                        }}
                    >
                        <div>
                            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                                JusticeFlow Engine
                            </span>
                            <strong style={{ display: 'block', fontSize: '1.1rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
                                {scheduled.length} Scheduled • {delegated.length} Delegated
                            </strong>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent-color)', fontWeight: '600' }}>
                                Optimized
                            </span>
                        </div>
                    </div>

                    {/* ==========================================
              2. SCHEDULED DEEP WORK (TIMELINE)
              ========================================== */}
                    {scheduled.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                            {scheduled.map((c, index) => (
                                <div key={`sched-${index}`} className="list-item" style={{ padding: '1rem', cursor: 'default' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>

                                        {/* Timeline Sequence Badge */}
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '50%',
                                            background: 'var(--accent-gradient)', color: 'var(--btn-text)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 'bold', fontSize: '0.9rem', flexShrink: 0,
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
                                        }}>
                                            {index + 1}
                                        </div>

                                        <div>
                                            <strong style={{ color: 'var(--text-main)', fontSize: '1.05rem', display: 'block', marginBottom: '0.1rem' }}>
                                                {c.name}
                                            </strong>
                                            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                                                Block: {formatSlots(c.assignedSlots)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Dynamic Priority Highlight */}
                                    <code style={{
                                        fontSize: '0.8rem',
                                        background: 'transparent',
                                        border: 'none',
                                        fontWeight: '600',
                                        color: (c.priority === 'Very High' || c.priority === 'High') ? 'var(--accent-color)' : 'var(--text-main)'
                                    }}>
                                        {c.priority}
                                    </code>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ==========================================
              3. DELEGATION ACTION PANEL
              ========================================== */}
                    {delegated.length > 0 && (
                        <div style={{ borderTop: '1px solid var(--item-border)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                            <h3 style={{
                                fontSize: '0.85rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                color: 'var(--accent-color)',
                                marginBottom: '1rem',
                                fontWeight: '600'
                            }}>
                                Action Required: Delegation
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {delegated.map((c, index) => (
                                    <div key={`del-${index}`} style={{
                                        padding: '1rem',
                                        background: 'var(--item-hover-bg)',
                                        borderLeft: '3px solid var(--accent-color)',
                                        borderRadius: '4px'
                                    }}>
                                        <strong style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '0.35rem' }}>
                                            {c.name}
                                        </strong>

                                        <div style={{ marginBottom: '0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent-color)', textTransform: 'uppercase' }}>
                                            Priority: {c.priority} • Requires: {c.duration}h • Due: Hour {c.deadline}
                                        </div>

                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5, fontStyle: 'italic' }}>
                                            {c.reason}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            ) : (
                /* ==========================================
                   4. EMPTY STATE
                   ========================================== */
                <div style={{
                    height: '350px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    fontStyle: 'italic',
                    letterSpacing: '0.05em'
                }}>
                    Awaiting algorithm execution...
                </div>
            )}
        </div>
    );
}