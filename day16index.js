// EJS (Embedded JavaScript) - Template Engine (powerful way To render dynamic html pages using node & express)
// decalre :- <%=EJS%>
// what is Template Engine
// what is EJS and why it's used 
// Express Setup
// Configure EJS as template engine
// Render static and dynamic data

import express from 'express';

const app = express();
const PORT = 3003;

// Set EJS as templating engine
app.set('view engine', 'ejs');

// Define a simple route
app.get('/', (req, res) => {
    res.render('day16index', { title: 'Hello from EJS', message: 'Welcome to the Home Page!'});
});

// Define Dynamic Route
app.get('/user/:username', (req, res) => {
    const username = req.params.username;
    res.render('day16index', { title: 'User Page', message: `Welcome ${username}!`});
});

// run server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});