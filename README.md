# Bulbulay House — 3D Psychological Horror

Interactive 3D horror showcase and game-design prototype built with React, Three.js (`@react-three/fiber` + `@react-three/drei`), and procedural Web Audio.

## Development Team
- **M. Hassan Farooq** — Lead Gameplay & Horror Systems
- **Mr. Zain Ali** — 3D Haunted Architecture & Level Design
- **Sayyab Gulfraz Abbasi** — Stalker AI & Paranormal Mechanics
- **Asad Minhas** — Binaural Audio, Lighting & Shaders

## Project Structure
```text
src/
├── audio/          # Procedural Web Audio drone, EMF, thunder & Speech API narrator
├── components/
│   ├── sections/   # Hero, Haunted Zones, 3D Game Design, and Developer Credits
│   └── ui/         # Persistent top HUD bar
├── config/         # Zone data, game loop phases, mechanics, and team roster
├── scene/          # Modular Three.js diorama (House, Blood Moon, Storm FX, Beacons)
└── styles/         # Horror theme styling & CRT/glitch animations
```

## Management Contact
- **Email**: `management.moonstudios@gmail.com`

## Local Setup
```bash
npm install
npm run server   # Starts Express backend on http://localhost:3001
npm run dev      # Starts Vite frontend on http://localhost:5173 (proxies /api to :3001)
```

## Backend API (`server/index.js`)
- `GET /api/health` — Server status & saved record counts
- `GET /api/submissions` — View saved playtest signups & management inquiries
- `POST /api/playtests` — Save a closed-alpha playtest email to `server/data/db.json`
- `POST /api/contact` — Save a message routed to `management.moonstudios@gmail.com`
