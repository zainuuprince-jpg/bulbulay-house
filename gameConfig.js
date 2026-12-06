export const STUDIO_CONTACT = {
    email: 'management.moonstudios@gmail.com',
    studio: 'MoonStudios',
    project: 'Bulbulay House 3D',
};

export const DEVELOPERS = [
    {
        name: 'M. Hassan Farooq',
        role: 'Lead Gameplay & Horror Systems',
        badge: 'SYSTEMS LEAD',
    },
    {
        name: 'Mr. Zain Ali',
        role: '3D Haunted Architecture & Level Design',
        badge: 'WORLD ARCHITECT',
    },
    {
        name: 'Sayyab Gulfraz Abbasi',
        role: 'Stalker AI & Paranormal Mechanics',
        badge: 'AI ENGINEER',
    },
    {
        name: 'Asad Minhas',
        role: 'Binaural Audio, Lighting & Shaders',
        badge: 'ATMOSPHERE LEAD',
    },
];

export const HOUSE_ZONES = [
    {
        id: 'living-hall',
        code: 'ZONE-01',
        title: 'CURSED LIVING HALL',
        threat: 'CRITICAL',
        accent: '#ff1e42',
        secondary: '#7f1d1d',
        cameraPos: [0.6, 0.5, 6.8],
        markerPos: [-0.85, -0.35, 1.35],
        whisper: 'Entering the Cursed Living Hall. Do not look at the television.',
        summary:
            'The sitcom couch sits empty beneath a flickering ceiling fan—until the CRT television turns itself on.',
        mechanic:
            'Acoustic Shadow AI stalks footsteps on creaking floorboards; crouch behind furniture when lights dim.',
    },
    {
        id: 'attic-tapes',
        code: 'ZONE-02',
        title: 'THE ATTIC ARCHIVE',
        threat: 'HIGH',
        accent: '#c084fc',
        secondary: '#581c87',
        cameraPos: [-1.8, 1.4, 6.2],
        markerPos: [0.0, 1.45, 0.9],
        whisper: 'The Attic Archive. Rewind the tape before the door locks.',
        summary:
            'Dusty VHS reels hold distorted memories of the house. Rewinding a tape physically alters locked doors.',
        mechanic:
            'VHS Reality Tears: scrub timeline cassettes to shift doorways between 1998 and the nightmare present.',
    },
    {
        id: 'basement-seal',
        code: 'ZONE-03',
        title: 'SUB-LEVEL CELLAR',
        threat: 'EXTREME',
        accent: '#38bdf8',
        secondary: '#0f172a',
        cameraPos: [2.1, -0.5, 6.3],
        markerPos: [1.1, -0.95, 0.8],
        whisper: 'Sub level cellar reached. Something is breathing beneath the stairs.',
        summary:
            'Flooded concrete stairs descend below the foundation where EMF needles peg at 5.0.',
        mechanic:
            'Thermal & UV Flashlight Modes expose invisible sigils etched across wet walls while draining battery.',
    },
    {
        id: 'blood-eclipse',
        code: 'ZONE-04',
        title: 'BLOOD MOON ROOFTOP',
        threat: 'LETHAL',
        accent: '#fb7185',
        secondary: '#991b1b',
        cameraPos: [0.0, 1.9, 7.2],
        markerPos: [0.0, 2.35, -1.8],
        whisper: 'Blood Moon eclipse active. Hold your breath and survive.',
        summary:
            'Every midnight cycle the crimson moon aligns with the crooked chimney, awakening the house itself.',
        mechanic:
            'Sanity Collapse Phase: walls elongate in real time; maintain heartbeat calm via breathing QTEs.',
    },
];

export const GAME_DESIGN_PILLARS = [
    {
        id: 'non-euclidean',
        name: 'Sanity-Warped Architecture',
        metric: 'DYNAMIC MESH SHIFT',
        fill: 96,
        description:
            'As your sanity drops below 40%, familiar hallways of Bulbulay House subtly stretch, doors relocate behind your back, and portraits track your camera.',
    },
    {
        id: 'vhs-rewind',
        name: 'VHS Reality Scrubbing',
        metric: 'TEMPORAL PUZZLES',
        fill: 92,
        description:
            'Insert cursed Betamax/VHS tapes into haunted CRT sets to rewind rooms into earlier states—repairing collapsed stairs or revealing hidden keys.',
    },
    {
        id: 'sound-ai',
        name: 'Binaural Acoustic Stalker',
        metric: '3D RAYTRACED AUDIO',
        fill: 95,
        description:
            'The house entities hunt by sound waves: glass shards, ringing landline phones, and heavy sprint breathing echo realistically across rooms.',
    },
    {
        id: 'emf-uv',
        name: 'Dual-Spectrum Survival Rig',
        metric: 'EMF + UV OPTICS',
        fill: 90,
        description:
            'Balance a dying halogen flashlight, ultraviolet sigil reveals, and a 5-stage EMF meter that warns of approaching anomalies through static.',
    },
];

export const CORE_LOOP = [
    { step: '01', title: 'INFILTRATE', detail: 'Enter Bulbulay House after midnight with only a dying flashlight and EMF scanner.' },
    { step: '02', title: 'RECOVER TAPES', detail: 'Locate corrupted VHS reels across shifting rooms to unlock the house timeline.' },
    { step: '03', title: 'EVADE ENTITIES', detail: 'Cut your light, hold your breath, and hide when the Blood Moon flicker begins.' },
    { step: '04', title: 'BREAK THE LOOP', detail: 'Perform the cellar ritual before 03:33 AM or become part of the broadcast forever.' },
];
