// ES Module

import express from 'express'; // importing express module
const app = express();

// Home Route

app.get('/', (req, res) => {
    res.send('Welcome to the Home Page!'); // res.send() is used to send a response to the client, it can send a string, an object, an array, etc. In this case, we are sending a string as a response.
});

// About Route
app.get('/about', (req, res) => {
    res.send('<h1>About Us</h1><p>This is the About Page!</p>');
});

// Profile Route
app.get('/profile', (req, res) => {
    res.send('This is the Profile Page!');
});

// Start the server

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


// export

import { add } from './day2math.js';

const result = add(5, 10);
console.log(`The sum of 5 and 10 is: ${result}`);