import React from 'react';

export default function DocketBacklog({ cases, onOptimize, onDelete }) {
    return (
        <div className="card">
            <h2>Docket Backlog</h2>

            <div className="scroll-area">
                {cases && cases.length > 0 ? (
                    cases.map((c) => (
                        <div
                            key={c._id}
                            className="list-item"
                            style={{ position: 'relative', paddingRight: '3.5rem' }} // Extra padding so text doesn't overlap the delete button
                        >

                            {/* Left Side: Case Name & Client */}
                            <div>
                                <strong style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}>
                                    {c.name}
                                </strong>
                                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                                    {c.client || 'Unknown Client'}
                                </span>
                            </div>

                            {/* Right Side: Priority & Deadline */}
                            <div style={{ textAlign: 'right' }}>
                                <strong style={{
                                    display: 'block',
                                    fontSize: '0.9rem',
                                    /* Dynamic coloring: Very High priorities glow with your accent color */
                                    color: (c.priority === 'Very High' || c.priority === 'High') ? 'var(--accent-color)' : 'var(--text-main)'
                                }}>
                                    {c.priority}
                                </strong>
                                <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>Due: {c.deadline}h</span>
                            </div>

                            {/* Premium "Resolve" (Delete) Button */}
                            <button
                                onClick={() => onDelete(c._id)}
                                title="Resolve Case"
                                style={{
                                    position: 'absolute',
                                    right: '1rem',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--accent-color)',
                                    cursor: 'pointer',
                                    opacity: 0.5,
                                    transition: 'all 0.2s ease',
                                    padding: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.opacity = '1';
                                    e.currentTarget.style.transform = 'scale(1.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.opacity = '0.5';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                            </button>

                        </div>
                    ))
                ) : (
                    /* Empty State */
                    <div style={{
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0.6,
                        fontStyle: 'italic',
                        letterSpacing: '0.05em'
                    }}>
                        Your docket is clear.
                    </div>
                )}
            </div>

            <button className="btn-primary" onClick={onOptimize} style={{ marginTop: '1.5rem' }}>
                GENERATE OPTIMAL SCHEDULE
            </button>
        </div>
    );
}