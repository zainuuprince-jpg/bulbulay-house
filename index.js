import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DB_PATH = path.join(__dirname, 'data', 'db.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PORT = Number(process.env.PORT) || 3001;
const MANAGEMENT_EMAIL = 'management.moonstudios@gmail.com';

const app = express();
app.use(express.json());

async function readDb() {
    try {
        const raw = await fs.readFile(DB_PATH, 'utf8');
        const parsed = JSON.parse(raw);
        return {
            playtests: Array.isArray(parsed.playtests) ? parsed.playtests : [],
            contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
        };
    } catch {
        return { playtests: [], contacts: [] };
    }
}

async function writeDb(data) {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function isValidEmail(email) {
    return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

app.get('/api/health', async (_req, res) => {
    const db = await readDb();
    res.json({
        ok: true,
        studio: 'MoonStudios',
        project: 'Bulbulay House 3D',
        managementEmail: MANAGEMENT_EMAIL,
        counts: {
            playtests: db.playtests.length,
            contacts: db.contacts.length,
        },
    });
});

app.get('/api/submissions', async (_req, res) => {
    const db = await readDb();
    res.json({
        managementEmail: MANAGEMENT_EMAIL,
        playtests: db.playtests,
        contacts: db.contacts,
    });
});

app.post('/api/playtests', async (req, res) => {
    const email = req.body?.email?.trim().toLowerCase();
    if (!isValidEmail(email)) {
        return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }

    const db = await readDb();
    const existing = db.playtests.find((entry) => entry.email === email);
    if (existing) {
        return res.json({
            ok: true,
            id: existing.id,
            alreadyRegistered: true,
            totalPlaytests: db.playtests.length,
            managementEmail: MANAGEMENT_EMAIL,
        });
    }

    const entry = {
        id: `PT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        email,
        routedTo: MANAGEMENT_EMAIL,
        createdAt: new Date().toISOString(),
    };

    db.playtests.push(entry);
    await writeDb(db);

    return res.status(201).json({
        ok: true,
        id: entry.id,
        totalPlaytests: db.playtests.length,
        managementEmail: MANAGEMENT_EMAIL,
    });
});

app.post('/api/contact', async (req, res) => {
    const name = req.body?.name?.trim();
    const email = req.body?.email?.trim().toLowerCase();
    const message = req.body?.message?.trim();

    if (!name || !isValidEmail(email) || !message) {
        return res.status(400).json({
            ok: false,
            error: 'Name, valid email, and message are required.',
        });
    }

    const db = await readDb();
    const ticket = {
        id: `MSG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        name,
        email,
        message,
        routedTo: MANAGEMENT_EMAIL,
        createdAt: new Date().toISOString(),
    };

    db.contacts.push(ticket);
    await writeDb(db);

    return res.status(201).json({
        ok: true,
        id: ticket.id,
        routedTo: MANAGEMENT_EMAIL,
    });
});

// Serve production Vite build when present
app.use(express.static(DIST_DIR));
app.use(async (req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    try {
        await fs.access(path.join(DIST_DIR, 'index.html'));
        res.sendFile(path.join(DIST_DIR, 'index.html'));
    } catch {
        next();
    }
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`MoonStudios backend listening on http://localhost:${PORT}`);
    console.log(`Management routing email: ${MANAGEMENT_EMAIL}`);
});
