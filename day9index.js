// Middleware in Express.js

// Middleware is a function that run between req & res
// ye har incoming request par execute hota hai, aur request/response object ko access, modify, ya process kar sakta hai

// Types of Middleware:-
// 1) Application Level
// 2) Router Level
// 3) Built-in
// 4) Third-Party
// 5) Error handling

// 1) Application Level:- Apply logic to the whole app or specifi paths: logging, authentication, headers etc

import express from 'express';

const app = express();
const PORT = 3005;

app.use((req,res,next)=>{
    console.log(`[${new Date().toLocaleDateString()}] ${req.method} ${req.url}`);
    next(); // to move on next process
});

app.use('/admin', (req,res,next) => {
    console.log("Admin Section Accessed");
    next(); // to move on next process
});

app.get('/', (req, res) => {
    res.send("Hello Home!");
});

app.get('/about', (req, res) => {
    res.send("Hello About Page!");
});

app.use('/admin/dashboard', (req,res) => {
    res.send("Hello Admin Page!");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});