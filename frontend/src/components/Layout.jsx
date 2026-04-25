import React, { useState, useEffect, useRef } from 'react';

export default function Layout({ children }) {
    const [time, setTime] = useState(new Date());
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [theme, setTheme] = useState('dark');
    const dropdownRef = useRef(null);

    // 1. Master Clock Engine: Elegant, real-time pulse
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // 2. Theme Orchestrator: Applies the data-theme attribute to the HTML root
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // 3. UX Polish: Close dropdown if user clicks outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsSettingsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
        setIsSettingsOpen(false); // Snap close after selection for a crisp feel
    };

    return (
        <div className="layout-wrapper">

            {/* TOP NAVIGATION
        Built for perfect absolute centering. The left and right flex sides 
        act as anchors so the title never shifts off-center.
      */}
            <nav className="top-nav">

                {/* LEFT COMPONENT: The Real-Time Clock */}
                <div className="nav-side nav-left">
                    <div className="clock-widget" title="Current Local Time">
                        {/* Elegant, minimalist clock SVG */}
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span style={{ letterSpacing: '0.05em', fontWeight: '500' }}>
                            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                </div>

                {/* CENTER COMPONENT: Royal Branding (Absolute Positioned) */}
                <div className="nav-center">
                    <h1 style={{
                        fontFamily: 'var(--heading)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        margin: 0,
                        lineHeight: 1
                    }}>
                        JUSTICEFLOW
                    </h1>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        marginTop: '0.4rem'
                    }}>
                        <div style={{ height: '1px', width: '20px', background: 'var(--accent-color)', opacity: 0.5 }}></div>
                        <p style={{
                            color: 'var(--accent-color)',
                            fontSize: '0.65rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            margin: 0,
                            fontWeight: '600'
                        }}>
                            JSM Associates
                        </p>
                        <div style={{ height: '1px', width: '20px', background: 'var(--accent-color)', opacity: 0.5 }}></div>
                    </div>
                </div>

                {/* RIGHT COMPONENT: The Command Center (Settings) */}
                <div className="nav-side nav-right" ref={dropdownRef}>
                    <button
                        className="settings-btn"
                        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                        aria-label="Settings and Preferences"
                    >
                        {/* Minimalist Gear SVG */}
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                    </button>

                    {/* Premium Glassmorphism Dropdown */}
                    {isSettingsOpen && (
                        <div className="settings-dropdown">
                            <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid var(--item-border)', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                                    Interface Preferences
                                </span>
                            </div>

                            <button className="dropdown-item" onClick={toggleTheme}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    background: 'var(--item-bg)',
                                    border: '1px solid var(--item-border)',
                                    marginRight: '12px'
                                }}>
                                    {theme === 'dark' ? '☀️' : '🌙'}
                                </div>
                                <span style={{ fontWeight: '500', letterSpacing: '0.05em' }}>
                                    {theme === 'dark' ? 'Crisp White Theme' : 'Matte Black Theme'}
                                </span>
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            {/* DYNAMIC CONTENT INJECTION */}
            <main className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {children}
            </main>

        </div>
    );
}