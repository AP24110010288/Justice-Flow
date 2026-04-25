/**
 * JUSTICEFLOW API SERVER
 * Final Production Version (Local JSON + IPv4 Bind)
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// ==========================================
// 1. MIDDLEWARE
// ==========================================
app.use(express.json());
app.use(cors());

// ==========================================
// 2. LOCAL DATABASE ENGINE (db.json)
// ==========================================
const DB_FILE = path.join(__dirname, 'db.json');

function readDB() {
    try {
        // If the file doesn't exist, generate a clean docket instantly
        if (!fs.existsSync(DB_FILE)) {
            fs.writeFileSync(DB_FILE, JSON.stringify([]));
            return [];
        }

        // Read synchronously for absolute maximum stability
        const data = fs.readFileSync(DB_FILE, 'utf8');

        // Safety check against corrupted or completely empty files
        if (!data || data.trim() === '') {
            fs.writeFileSync(DB_FILE, JSON.stringify([]));
            return [];
        }

        return JSON.parse(data);
    } catch (err) {
        console.error("⚠️ Database read anomaly detected. Formatting clean docket...");
        fs.writeFileSync(DB_FILE, JSON.stringify([]));
        return [];
    }
}

function writeDB(data) {
    // Instantly commits changes to the local filesystem
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// ==========================================
// 3. CORE API ROUTES
// ==========================================

// Health Check
app.get('/', (req, res) => {
    res.status(200).json({ status: 'Operational', architecture: 'Synchronous Local JSON' });
});

// READ: Fetch all cases for the docket
app.get('/api/cases', (req, res) => {
    try {
        const cases = readDB();
        // Sort logically by newest case first
        cases.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        res.status(200).json(cases);
    } catch (error) {
        res.status(500).json({ message: 'Server error retrieving docket', error: error.message });
    }
});

// CREATE: Intake a new substantive draft
app.post('/api/cases', (req, res) => {
    try {
        const { name, client, priority, duration, deadline } = req.body;

        // Strict validation to protect the algorithm
        if (!name || !client || !duration || !deadline) {
            return res.status(400).json({ message: 'Missing critical case parameters' });
        }

        const cases = readDB();

        const newCase = {
            _id: Date.now().toString(), // Unique ID generation
            name,
            client,
            priority: priority || 'Mid',
            duration: Number(duration),
            deadline: Number(deadline),
            createdAt: new Date().toISOString()
        };

        cases.push(newCase);
        writeDB(cases);

        res.status(201).json(newCase);
    } catch (error) {
        res.status(500).json({ message: 'Failed to commit case to local database', error: error.message });
    }
});

// DELETE: Resolve and clear a case from the desk
app.delete('/api/cases/:id', (req, res) => {
    try {
        const cases = readDB();
        const caseIndex = cases.findIndex(c => c._id === req.params.id);

        if (caseIndex === -1) {
            return res.status(404).json({ message: 'Matter not found on current docket' });
        }

        cases.splice(caseIndex, 1);
        writeDB(cases);

        res.status(200).json({ message: 'Matter successfully resolved' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to resolve matter', error: error.message });
    }
});

// ==========================================
// 4. SERVER INITIALIZATION
// ==========================================
const PORT = 5000;

// Explicitly binding to 127.0.0.1 (IPv4) perfectly bypasses the macOS Safari networking bug
app.listen(PORT, '127.0.0.1', () => {
    console.log(`\n=========================================`);
    console.log(`🚀 JUSTICEFLOW ENGINE SECURED & ACTIVE`);
    console.log(`📂 Database Protocol: Local File System (db.json)`);
    console.log(`📡 Host Address: http://127.0.0.1:${PORT}`);
    console.log(`=========================================\n`);
});