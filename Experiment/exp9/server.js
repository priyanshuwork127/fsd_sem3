
const express = require('express');
const mongoose = require('mongoose');

const Student = require('./models/student');

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/student_db')
.then(() => {
    console.log('MongoDB connected');
})
.catch((err) => {
    console.log('Database connection failed:', err.message);
});

app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
});


app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
