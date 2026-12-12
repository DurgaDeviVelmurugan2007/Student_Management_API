const express = require('express');
const router = express.Router();

const controller = require('../controllers/studentcontroller');

// GET all students
router.get('/', controller.getAllStudents);

// GET student by ID
router.get('/:id', controller.getStudentById);

// POST new student
router.post('/', controller.addStudent);

// PUT update student
router.put('/:id', controller.updateStudent);

// DELETE student
router.delete('/:id', controller.deleteStudent);

module.exports = router;
