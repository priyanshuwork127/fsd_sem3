
const express = require('express');
const app = express();

app.use(express.json());

const students = [];

app.post('/students', (req, res) => {
    const { name, rollno } = req.body;

    students.push({ name, rollno });

    res.status(201).json({
        message: 'Student created successfully'
    });
});

app.get('/students', (req, res) => {
    res.json({ students });
});

app.put('/students/:rollno', (req, res) => {
    const rollno = Number(req.params.rollno);

    const index = students.findIndex(
        student => student.rollno === rollno
    );

    if (index !== -1) {
        students[index] = {
            ...students[index],
            ...req.body
        };

        res.json({ message: 'Student updated successfully' });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// DELETE - Delete student
app.delete('/students/:rollno', (req, res) => {
    const rollno = Number(req.params.rollno);

    const index = students.findIndex(
        student => student.rollno === rollno
    );

    if (index !== -1) {
        students.splice(index, 1);

        res.json({ message: 'Student deleted successfully' });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
