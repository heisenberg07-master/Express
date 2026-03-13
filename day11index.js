// Built-in Middleware
// Ready Made functions from express
// common ones:- express.json(), express.urlencoded(), express.static()
// used for body parsing & serving static files
// no need to call next() yourself - handled internally

import express from 'express';
const app = express();
const PORT = 3005;

// middleware

app.use(express.json()); // parse

app.use(express.urlencoded({ extended: true }));

app.use(express.static('pages'));

app.post ('/api/user', (req, res) => {
    console.log('JSON Body:', req.body);
    res.json({msg: 'JSON Data Received', data: req.body});
});

// routes

app.post ('/register', (req, res) => {
    console.log('Form Body:', req.body);
    res.send(`Thanks, ${req.body.username}`);
});

app.get ('/hello', (req, res) => {
    res.send("Hello from the express server");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});