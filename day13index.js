// Error Handling Middleware - (in express, 4 parameater middleware becomes error handler automatically)
// error, req, res, next
// Handles errors in one central place
// Register with app.use()
// Sends custom error response
// Stops crashing the app
// Can log or process errors before responding

import express from 'express';

const app = express();
const PORT = 3005;

app.get('/', (req, res) => {
    res.send('Hello Page');
});

app.get('/fail', (req, res, next) => {
    // Artificial Error Creation
    const err = new Error("Something went wrong!");
    err.statusCode = 400; // Custom Status COde
    next(err) // Pass the error to the next middleware (error handler)
});

// Error Handling middleware

app.use((err, req, res, next) => {
    console.log("Error caught by middleware:", err.message);
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});