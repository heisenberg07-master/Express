// API Integration + Dynamic Data Rendering
// Fetching data from an external API
// Sending API data to EJS view
// Using loops to render results

import express from "express";
import fetch from 'node-fetch'; // for fetch API

const app = express();
const PORT = 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');

// routes
app.get('/posts', async (req, res) => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        console.log(posts);
        
        res.render('posts', { posts });
    } catch (error) {
        res.status(500).send('Error fetching posts');
    }
});


// run server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})