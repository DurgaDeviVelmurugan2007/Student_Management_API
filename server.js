
const express = require('express');
require('dotenv').config();

const db = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

// Test MySQL connection
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 AS result');

        res.json({
            message: 'MySQL connected successfully!',
            result: rows[0]
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// Student CRUD routes
app.use('/api/students', studentRoutes);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
