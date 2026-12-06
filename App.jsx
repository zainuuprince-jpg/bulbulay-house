import React, { useEffect, useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import BulbulayScene from './scene/BulbulayScene';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/sections/HeroSection';
import ZonesSection from './components/sections/ZonesSection';
import DesignSection from './components/sections/DesignSection';
import DevelopersSection from './components/sections/DevelopersSection';
import { HOUSE_ZONES, STUDIO_CONTACT } from './config/gameConfig';
import { horrorAudio } from './audio/horrorAudio';

export default function App() {
    const [activeZoneId, setActiveZoneId] = useState(HOUSE_ZONES[0].id);
    const [orbitMode, setOrbitMode] = useState(false);
    const [visionMode, setVisionMode] = useState('flashlight');
    const [fxMode, setFxMode] = useState('storm');
    const [surgeTick, setSurgeTick] = useState(0);
    const [glitchFlash, setGlitchFlash] = useState(false);
    const [audioEnabled, setAudioEnabled] = useState(false);
    const [sanity, setSanity] = useState(84);
    const [activeSection, setActiveSection] = useState('overview');

    const activeZone = useMemo(
        () => HOUSE_ZONES.find((z) => z.id === activeZoneId) || HOUSE_ZONES[0],
        [activeZoneId]
    );

    const emfLevel = useMemo(() => {
        if (visionMode === 'eclipse' || fxMode === 'poltergeist') return 5;
        if (activeZone.threat === 'LETHAL' || activeZone.threat === 'CRITICAL') return 4;
        if (activeZone.threat === 'EXTREME') return 5;
        return 3;
    }, [activeZone, visionMode, fxMode]);

    useEffect(() => {
        document.documentElement.style.setProperty('--active-accent', activeZone.accent);
    }, [activeZone.accent]);

    useEffect(() => {
        const ids = ['overview', 'zones', 'design', 'developers'];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { threshold: 0.32 }
        );

        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        return () => {
            horrorAudio.stopAmbient();
            horrorAudio.stopVoice();
        };
    }, []);

    const triggerGlitchPulse = () => {
        setGlitchFlash(true);
        setTimeout(() => setGlitchFlash(false), 520);
    };

    const handleToggleAudio = () => {
        if (!audioEnabled) {
            horrorAudio.voiceEnabled = true;
            horrorAudio.startAmbient();
            horrorAudio.playGhostChime();
            horrorAudio.speak('Welcome to Bulbulay House. Keep your flashlight on.');
            setAudioEnabled(true);
        } else {
            horrorAudio.voiceEnabled = false;
            horrorAudio.stopAmbient();
            horrorAudio.stopVoice();
            setAudioEnabled(false);
        }
    };

    const handleNavigate = (sectionId) => {
        if (orbitMode) setOrbitMode(false);
        setActiveSection(sectionId);
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleZoneSelect = (id) => {
        const targetZone = HOUSE_ZONES.find((z) => z.id === id);
        setActiveZoneId(id);
        setSurgeTick((t) => t + 1);
        setSanity((prev) => Math.max(22, prev - 11));
        triggerGlitchPulse();

        if (audioEnabled) {
            horrorAudio.playEmfPing(emfLevel);
            horrorAudio.speak(targetZone?.whisper || 'Anomaly detected.');
        }
    };

    const handleFxModeChange = (modeId) => {
        setFxMode(modeId);
        setSurgeTick((t) => t + 1);
        triggerGlitchPulse();

        if (audioEnabled) {
            if (modeId === 'storm') {
                horrorAudio.playThunderRumble();
                horrorAudio.speak('The storm is breaking over Bulbulay House.');
            } else if (modeId === 'poltergeist') {
                horrorAudio.playGhostChime();
                horrorAudio.speak('Poltergeist activity rising.');
            } else {
                horrorAudio.playEmfPing(5);
                horrorAudio.speak('Signal corrupted. Tape distortion.');
            }
        }
    };

    const handleSurgeTrigger = () => {
        if (!audioEnabled) {
            horrorAudio.voiceEnabled = true;
            horrorAudio.startAmbient();
            setAudioEnabled(true);
        }
        setSurgeTick((t) => t + 1);
        setSanity((prev) => Math.max(18, prev - 9));
        triggerGlitchPulse();
        horrorAudio.playThunderRumble();
        horrorAudio.speak('It is right behind you inside Bulbulay House.');
    };

    return (
        <div
            className={`app-root ${fxMode === 'glitch' ? 'vhs-glitch-mode' : ''} ${glitchFlash ? 'surge-glitch' : ''}`}
        >
            <BulbulayScene
                activeZone={activeZone}
                orbitMode={orbitMode}
                visionMode={visionMode}
                fxMode={fxMode}
                surgeTick={surgeTick}
                onSelectZone={handleZoneSelect}
            />

            <div className={`hud-vignette ${sanity < 45 ? 'sanity-low' : ''}`} />
            <div className="scanlines" />

            <Navbar
                activeSection={activeSection}
                onNavigate={handleNavigate}
                orbitMode={orbitMode}
                onToggleOrbit={() => setOrbitMode((v) => !v)}
                audioEnabled={audioEnabled}
                onToggleAudio={handleToggleAudio}
            />

            <main className={`ui-layer ${orbitMode ? 'orbit-hidden' : ''}`}>
                <HeroSection
                    activeZone={activeZone}
                    sanity={sanity}
                    emfLevel={emfLevel}
                    audioEnabled={audioEnabled}
                    visionMode={visionMode}
                    fxMode={fxMode}
                    onNavigate={handleNavigate}
                    onToggleOrbit={() => setOrbitMode(true)}
                    onSurgeTrigger={handleSurgeTrigger}
                    onVisionChange={setVisionMode}
                    onFxChange={handleFxModeChange}
                    onRestoreSanity={() => setSanity(100)}
                />

                <ZonesSection activeZoneId={activeZone.id} onSelectZone={handleZoneSelect} />
                <DesignSection accent={activeZone.accent} />
                <DevelopersSection accent={activeZone.accent} />

                <footer className="footer">
                    <div className="container footer-inner">
                        <span>
                            BULBULAY HOUSE // DEVELOPED BY M. HASSAN FAROOQ, MR. ZAIN ALI, SAYYAB GULFRAZ ABBASI &amp; ASAD MINHAS
                        </span>
                        <a
                            href={`mailto:${STUDIO_CONTACT.email}`}
                            style={{ color: '#fda4af', textDecoration: 'none' }}
                        >
                            {STUDIO_CONTACT.email}
                        </a>
                    </div>
                </footer>
            </main>

            {orbitMode && (
                <div className="orbit-exit-banner glass-panel-strong">
                    <span className="font-mono" style={{ fontSize: '0.75rem', color: '#fecdd3' }}>
                        3D HOUSE INSPECT // DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ROOM BEACONS
                    </span>
                    <button type="button" className="orbit-toggle" onClick={() => setOrbitMode(false)}>
                        <Eye size={14} />
                        <span>SHOW HUD</span>
                    </button>
                </div>
            )}
        </div>
    );
}
