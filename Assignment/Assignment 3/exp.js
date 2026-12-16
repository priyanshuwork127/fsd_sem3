
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const frontendPath = __dirname;

app.use((req, res, next) => {
    console.log("Middleware executed");
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    next();
});

app.use(express.static(frontendPath));

app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'home.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(frontendPath, 'about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(frontendPath, 'contact.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
