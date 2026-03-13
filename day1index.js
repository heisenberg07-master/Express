const express = require('express');
const app = express();

// Home Route

app.get('/', (req, res) => {
    res.send('Welcome to the Home Page!');
});

// About Route
app.get('/about', (req, res) => {
    res.send('This is the About Page!');
});

// Contact Route
app.get('/contact', (req, res) => {
    res.send('This is the Contact Page!');
});

// Start the server
const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});