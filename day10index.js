// Route Middleware & Modular Routes

// Router Level:- Attach Middleware to a specific router module for modular route handling
// express.Route (modular app) to get specific route

import express from 'express';
import userRoutes from './pages/userday10.js';

const app = express();
const PORT = 3005;

app.use = (req, res, next) => {
    console.log("Request Type:", req.method);
    next();
};

// middleware

const customeMiddlewareQuery = (req, res, next) => {
    console.log("Query", req.query.age);
    if(req.query.age && req.query.age < 18){
        res.send('<h1>You are not allowed</h1>');
    }
    next();
}

const customeMiddlewareURl = (req, res, next) => {
    console.log("URL", req.url);
    next();
}

app.get('/', (req, res) => {
    res.send('<h1>Hello, Home!</h1>');
});

app.get('/login', customeMiddlewareQuery, customeMiddlewareURl,  (req, res) => {
    res.send('<h1>Hello, login!</h1>');
});

app.get('/users', customeMiddlewareQuery, (req, res) => {
    res.send('<h1>Hello, users!</h1>');
});

app.get('/products', (req, res) => {
    res.send('<h1>Hello, products!</h1>');
});

// middleware

app.use((req, res, next)=> {
    console.log("Request URL:", req.url);
    next();
});

app.use('/users', userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});