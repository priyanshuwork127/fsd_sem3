
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const frontendPath = path.join(__dirname, '..', 'testing');

// Serve static files
app.use(express.static(frontendPath));

// Home
app.get(['/', '/home'], (req, res) => {
    res.sendFile(path.join(frontendPath, 'home.html'));
});

// About
app.get('/about', (req, res) => {
    res.sendFile(path.join(frontendPath, 'about.html'));
});

// Contact
app.get('/contact', (req, res) => {
    res.sendFile(path.join(frontendPath, 'contact.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
