import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Copy, Mail, Send, Users, Volume2 } from 'lucide-react';
import { DEVELOPERS, STUDIO_CONTACT } from '../../config/gameConfig';

export default function DevelopersSection({ accent }) {
    const [playtestEmail, setPlaytestEmail] = useState('');
    const [playtestStatus, setPlaytestStatus] = useState(null);
    const [playtestError, setPlaytestError] = useState('');
    const [playtestLoading, setPlaytestLoading] = useState(false);

    const [contactName, setContactName] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [contactMessage, setContactMessage] = useState('');
    const [contactStatus, setContactStatus] = useState(null);
    const [contactError, setContactError] = useState('');
    const [contactLoading, setContactLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handlePlaytestSubmit = async (e) => {
        e.preventDefault();
        if (!playtestEmail.trim()) return;
        setPlaytestLoading(true);
        setPlaytestError('');

        try {
            const res = await fetch('/api/playtests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: playtestEmail }),
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
                throw new Error(data.error || 'Failed to save playtest request.');
            }
            setPlaytestStatus(data);
            setPlaytestEmail('');
        } catch (err) {
            setPlaytestError(err.message);
        } finally {
            setPlaytestLoading(false);
        }
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
        setContactLoading(true);
        setContactError('');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: contactName,
                    email: contactEmail,
                    message: contactMessage,
                }),
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
                throw new Error(data.error || 'Failed to save inquiry.');
            }
            setContactStatus(data);
            setContactName('');
            setContactEmail('');
            setContactMessage('');
        } catch (err) {
            setContactError(err.message);
        } finally {
            setContactLoading(false);
        }
    };

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText(STUDIO_CONTACT.email).catch(() => { });
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <section id="developers" className="section">
            <div className="container">
                <div className="section-head">
                    <div>
                        <div className="section-kicker">03 // CREATORS &amp; MANAGEMENT</div>
                        <h2 className="section-title">THE DEVELOPERS</h2>
                    </div>
                    <p className="section-sub">
                        Crafted by a dedicated four-person horror development team bringing Bulbulay House into
                        interactive 3D terror.
                    </p>
                </div>

                <div className="devs-grid">
                    {DEVELOPERS.map((dev) => (
                        <div key={dev.name} className="dev-card glass-panel interactive">
                            <span className="dev-badge">{dev.badge}</span>
                            <div>
                                <div className="dev-name">{dev.name}</div>
                                <div className="dev-role">{dev.role}</div>
                            </div>
                            <div className="font-mono" style={{ fontSize: '0.68rem', color: '#fda4af' }}>
                                <Users size={13} style={{ verticalAlign: '-2px', marginRight: '0.35rem' }} />
                                BULBULAY HOUSE TEAM
                            </div>
                        </div>
                    ))}
                </div>

                {/* Playtest & Management Contact Grid */}
                <div className="contact-grid">
                    <div className="contact-card glass-panel interactive">
                        <div>
                            <div
                                className="font-mono"
                                style={{ fontSize: '0.74rem', color: accent, marginBottom: '0.45rem' }}
                            >
                                <Volume2 size={14} style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} />
                                CLOSED ALPHA PLAYTEST // SAVED TO DB
                            </div>
                            <h3 className="font-display" style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
                                REQUEST NIGHTMARE BUILD ACCESS
                            </h3>
                            <p style={{ color: '#a1a1aa', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                                Register your email to save your slot in the MoonStudios playtest database for early
                                Bulbulay House builds.
                            </p>
                        </div>

                        {playtestStatus ? (
                            <div className="saved-receipt">
                                <CheckCircle2 size={18} color="#22c55e" />
                                <div>
                                    <div className="font-mono" style={{ fontSize: '0.8rem', color: '#f8fafc' }}>
                                        SAVED // ID: {playtestStatus.id}
                                    </div>
                                    <div className="font-mono" style={{ fontSize: '0.7rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                                        {playtestStatus.alreadyRegistered
                                            ? 'Already on the playtest roster.'
                                            : `Total registered pilots: ${playtestStatus.totalPlaytests}`}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handlePlaytestSubmit} className="stack-form">
                                <input
                                    type="email"
                                    required
                                    className="input-glass"
                                    placeholder="survivor@bulbulayhouse.gg"
                                    value={playtestEmail}
                                    onChange={(e) => setPlaytestEmail(e.target.value)}
                                />
                                {playtestError && <div className="form-error">{playtestError}</div>}
                                <button type="submit" className="btn-blood" disabled={playtestLoading}>
                                    <span>{playtestLoading ? 'Saving...' : 'Save Playtest Slot'}</span>
                                    <ArrowRight size={16} />
                                </button>
                            </form>
                        )}
                    </div>

                    <div className="contact-card glass-panel interactive">
                        <div>
                            <div
                                className="font-mono"
                                style={{ fontSize: '0.74rem', color: accent, marginBottom: '0.45rem' }}
                            >
                                <Mail size={14} style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} />
                                STUDIO MANAGEMENT &amp; INQUIRIES
                            </div>
                            <h3 className="font-display" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                                CONTACT MOONSTUDIOS
                            </h3>

                            <div className="email-chip-row">
                                <a href={`mailto:${STUDIO_CONTACT.email}`} className="email-chip">
                                    <Mail size={14} />
                                    <span>{STUDIO_CONTACT.email}</span>
                                </a>
                                <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                                    <Copy size={13} />
                                    <span>{copied ? 'COPIED' : 'COPY'}</span>
                                </button>
                            </div>
                        </div>

                        {contactStatus ? (
                            <div className="saved-receipt">
                                <CheckCircle2 size={18} color="#22c55e" />
                                <div>
                                    <div className="font-mono" style={{ fontSize: '0.8rem', color: '#f8fafc' }}>
                                        TRANSMISSION SAVED // {contactStatus.id}
                                    </div>
                                    <div className="font-mono" style={{ fontSize: '0.7rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                                        Routed to {contactStatus.routedTo}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleContactSubmit} className="stack-form">
                                <div className="two-col-inputs">
                                    <input
                                        type="text"
                                        required
                                        className="input-glass"
                                        placeholder="Your Name"
                                        value={contactName}
                                        onChange={(e) => setContactName(e.target.value)}
                                    />
                                    <input
                                        type="email"
                                        required
                                        className="input-glass"
                                        placeholder="Your Email"
                                        value={contactEmail}
                                        onChange={(e) => setContactEmail(e.target.value)}
                                    />
                                </div>
                                <textarea
                                    required
                                    rows={2}
                                    className="input-glass textarea-glass"
                                    placeholder={`Message for ${STUDIO_CONTACT.email}...`}
                                    value={contactMessage}
                                    onChange={(e) => setContactMessage(e.target.value)}
                                />
                                {contactError && <div className="form-error">{contactError}</div>}
                                <button type="submit" className="btn-glass" disabled={contactLoading}>
                                    <Send size={15} />
                                    <span>{contactLoading ? 'Sending...' : 'Send & Save Message'}</span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
