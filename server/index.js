const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key_change_me';

app.use(cors({ origin: '*', credentials: false }));
app.use(express.json());

// In-memory data store
const adminUser = {
    id: 'admin-1',
    email: 'admin@example.com',
    name: 'Administrator',
    // Use a hash generated at startup for demo purposes
    passwordHash: bcrypt.hashSync('password123', 10)
};

let users = [
    { id: 'u1', name: 'Alice Johnson', email: 'alice@example.com' },
    { id: 'u2', name: 'Bob Smith', email: 'bob@example.com' },
    { id: 'u3', name: 'Charlie Nguyen', email: 'charlie@example.com' }
];

function generateToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });
}

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
        return res.status(401).json({ message: 'Missing token' });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

// Routes
app.get('/', (req, res) => {
    res.json({ status: 'ok', service: 'User API' });
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    if (email !== adminUser.email) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const isValid = await bcrypt.compare(password, adminUser.passwordHash);
    if (!isValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = generateToken({ sub: adminUser.id, email: adminUser.email, name: adminUser.name });
    res.json({ token, user: { id: adminUser.id, email: adminUser.email, name: adminUser.name } });
});

app.get('/api/users', authMiddleware, (req, res) => {
    res.json({ users });
});

app.post('/api/users', authMiddleware, (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }
    const newUser = { id: `u${Date.now()}`, name, email };
    users.unshift(newUser);
    res.status(201).json({ user: newUser });
});

app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API server listening on http://localhost:${PORT}`);
});

