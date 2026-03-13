//  MVC Architecture

// MVS Folder Structure + Controllers + Routes
// What is  MVC Architecture
// Seprate Routes, controllers, and views
// Use EJS to render from controller

import express from "express";
import homeRoutes from './routes/day17homeRoutes.js';

const app = express();
const PORT = 3003;


// Set EJS as templating engine
app.set('view engine', 'ejs');

// middleware
app.use('/', homeRoutes);

// run server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});