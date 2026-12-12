
const db = require('../config/db');

// Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get student by ID
exports.getStudentById = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM students WHERE id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add a new student
exports.addStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;

        const [result] = await db.query(
            'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)',
            [name, email, age, course]
        );

        res.status(201).json({
            message: 'Student added successfully',
            studentId: result.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update student
exports.updateStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;

        const [result] = await db.query(
            'UPDATE students SET name=?, email=?, age=?, course=? WHERE id=?',
            [name, email, age, course, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete student
exports.deleteStudent = async (req, res) => {
    try {
        const [result] = await db.query(
            'DELETE FROM students WHERE id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
