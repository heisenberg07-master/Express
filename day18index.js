//  Dynamic Routes + EJS Conditions

// Dynamic routes (like /user/:id)
// Using EJS conditionals (if, else)
// Display Data based on route params

import express from "express";

const app = express();
const PORT = 4000;

// Set EJS as templating engine
app.set('view engine', 'ejs');

// dummy data
const users = [
    {name: "Yash", id: 1, role: "Admin"},
    {name: "Raj", id: 2, role: "Editor"},
    {name: "Tejas", id: 3, role: "Viewer"}
]

// Dynamic Route
app.use('/users/:id', (req, res) => {
    const {id} = req.params;
    const user = users.find(u => u.id === parseInt(id));
    if(user) {
        res.render('user', {user});
    } else {
        res.status(404).send('User not found');
    }
});

// run server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});