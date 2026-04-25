import React, { useState, useEffect } from 'react';

// ==========================================
// THE LEGAL FACTORY DATABASE
// Auto-fills priority and duration based on task complexity
// ==========================================
const DRAFT_MATRIX = {
    "Custom / Other": { priority: "Mid", duration: 1 },
    "SLP (Supreme Court)": { priority: "Very High", duration: 8 },
    "Writ Petition (Art. 226)": { priority: "Very High", duration: 6 },
    "Original Plaint": { priority: "High", duration: 5 },
    "Written Statement": { priority: "High", duration: 4 },
    "Bail Application": { priority: "Very High", duration: 3 },
    "Injunction / Stay": { priority: "Very High", duration: 3 },
    "Master Service Agreement": { priority: "High", duration: 6 },
    "Legal Notice": { priority: "Mid", duration: 2 },
    "Condonation of Delay": { priority: "Low", duration: 1 },
    "NDA / Lease Agreement": { priority: "Low", duration: 1 },
};

export default function AddCaseModal({ isOpen, onClose, onAddCase }) {
    const [formData, setFormData] = useState({
        draftType: 'Custom / Other',
        name: '',
        client: '',
        priority: 'Mid',
        duration: 1,
        deadline: 8
    });

    // UX Feature: Close modal when hitting the "Escape" key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    // If the modal isn't supposed to be open, don't render anything
    if (!isOpen) return null;

    // ==========================================
    // SMART AUTO-FILL ENGINE
    // ==========================================
    const handleDraftTypeChange = (e) => {
        const selectedType = e.target.value;
        const autofill = DRAFT_MATRIX[selectedType];

        setFormData({
            ...formData,
            draftType: selectedType,
            // Auto-name the matter unless it's a custom task
            name: selectedType === 'Custom / Other' ? '' : selectedType,
            priority: autofill.priority,
            duration: autofill.duration,
            // Smart deadline estimation: Must be at least as long as the duration
            deadline: Math.max(formData.deadline, autofill.duration)
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Pass the perfectly formatted data back to App.jsx
        onAddCase({
            name: formData.name,
            client: formData.client,
            priority: formData.priority,
            duration: parseInt(formData.duration, 10),
            deadline: parseInt(formData.deadline, 10)
        });

        // Reset the form so it's clean for the next time you open it
        setFormData({ draftType: 'Custom / Other', name: '', client: '', priority: 'Mid', duration: 1, deadline: 8 });
        onClose();
    };

    // UX Feature: Close modal if user clicks the blurred background
    const handleOverlayClick = (e) => {
        if (e.target.className === 'modal-overlay') onClose();
    };

    return (
        <div
            className="modal-overlay"
            onClick={handleOverlayClick}
            style={{ backdropFilter: 'blur(10px)', backgroundColor: 'rgba(0,0,0,0.7)' }}
        >
            <div
                className="luxury-modal-container"
                style={{ animation: 'fadeInDown 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
            >

                {/* Classy Royal Header */}
                <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                    <h2 style={{
                        margin: 0,
                        fontSize: '1.2rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                        color: '#D4AF37', /* Royal Gold */
                        fontWeight: '400'
                    }}>
                        Intake Substantive Draft
                    </h2>
                    <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.75rem', color: '#666', letterSpacing: '0.05em' }}>
                        Assign parameters for algorithmic scheduling
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* Main Dropdown */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label className="luxury-label">Legal Task Category</label>
                        <select
                            className="luxury-input luxury-select"
                            value={formData.draftType}
                            onChange={handleDraftTypeChange}
                            style={{ color: '#D4AF37', fontWeight: '500', fontSize: '1.05rem' }}
                        >
                            {Object.keys(DRAFT_MATRIX).map(type => (
                                <option key={type} value={type} style={{ background: '#121212', color: '#fff' }}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* 2-Column Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div>
                            <label className="luxury-label">Specific Matter Name</label>
                            <input
                                type="text"
                                className="luxury-input"
                                required
                                placeholder="e.g. Writ Petition Formatting"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="luxury-label">Client Reference</label>
                            <input
                                type="text"
                                className="luxury-input"
                                required
                                placeholder="e.g. Case #2049"
                                value={formData.client}
                                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* 3-Column Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label className="luxury-label">Priority Level</label>
                            <select
                                className="luxury-input luxury-select"
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                            >
                                <option value="Very High">Very High</option>
                                <option value="High">High</option>
                                <option value="Mid">Mid</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>

                        <div>
                            <label className="luxury-label">Est. Time (Hrs)</label>
                            <input
                                type="number"
                                className="luxury-input"
                                required
                                min="1"
                                max="24"
                                value={formData.duration}
                                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="luxury-label">Absolute Due Hour</label>
                            <input
                                type="number"
                                className="luxury-input"
                                required
                                min={Math.max(1, formData.duration)}
                                max="24"
                                value={formData.deadline}
                                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* High-End Action Buttons */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2.5rem' }}>
                        <button type="button" className="luxury-btn-cancel" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="luxury-btn-primary">
                            Add to Docket
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}