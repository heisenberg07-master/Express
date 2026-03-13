// External Middleware | Morgan, CORS & More ( community package)

// Installed from NPM package
// Register with app.use()
// Add extra features:- logging, security, CORS, rate-limiting
// ex:- morgan, cors & express-rate-limit(DDOS attack, bot prevent)
// works on app-level or router-level
// call next() if creating custom logic inside middleware
// status(429) means too many requests

import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = 3005;

app.use(morgan('dev'));

app.use(cors());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: "Too many requests from this IP, please try again after 15 minutes",
    standardHeaders: true, // Return rate limit info in the "RateLimit"
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
})

app.use('/', limiter); // Apply rate limiting to all requests under

app.get('/', (req, res) => {
    res.send('Hello 3rd party middleware');
});

app.get('/api/data', (req, res) => {
    res.json({msg: 'Sample API Response'});
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
