import express from 'express';

const app = express.Router();

app.get('/', (req, res) => {
    res.send('<h1>Hello, Users!</h1>');
});

app.get('/profile', (req, res) => {
    res.send('<h1>User Profile!</h1>');
});


export default app;