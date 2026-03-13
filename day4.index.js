// Render HTML Login Form in POST Or Routes
// get absolute path
// send file in response

import express from 'express';

const app = express();
const PORT = 3004;

app.get('/', (req, res) => {
    res.send('<h1>Welcome to the home page</h1>')
});

app.get('/login', (req, res) => {
    res.send('day4login.html', { root: '.' }); // res.sendFile() is used to send a file as a response to the client. It takes the absolute path of the file as an argument and sends the file content as the response. In this case, we are sending the content of the day4login.html file as the response when the /login route is accessed. The { root: '.' } option is used to specify the root directory for resolving the file path, in this case, it is set to the current directory.
});

app.post('/submit', (req, res) => {
    res.send('<h1>Submit Page!<h1>');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


// .post while submitting the form, we can use app.post() to handle the form submission and process the data sent from the client. In this case, we are using app.get() for simplicity, but in a real application, you would typically use app.post() to handle form submissions securely.
// .get is used to handle GET requests, which are typically used for retrieving data or rendering pages. In this example, we are using app.get() to serve the login page and the submit page, but in a real application, you would likely use app.post() to handle the form submission and process the data sent from the client.

// single code inside login
// app.get('/login', (req, res) => {
//     res.send(`
//         <h1>Login Page</h1>
//         <form action="/submit" method="post">
//             <input type="text" name="username" placeholder="Username" required>
//             <input type="password" name="password" placeholder="Password" required>
//             <button type="submit">Login</button>
//         </form>
//     `);
// });



// using other file

// Render HTML Login Form in POST
// get absolute path
// send file in response

import express from 'express';
import submit from './pages/day4submit.js';
import login from './pages/day4login.js';
import home from './pages/day4home.js';

const app = express();
const PORT = 3004;

app.get('/', (req, res) => {
    res.send(home()); // home() is a function that returns the HTML content for the home page. We are calling this function and sending its return value as the response when the home route is accessed.
});

app.get('/login', (req, res) => {
    res.send(login()); // res.sendFile() is used to send a file as a response to the client. It takes the absolute path of the file as an argument and sends the file content as the response. In this case, we are sending the content of the day4login.html file as the response when the /login route is accessed. The { root: '.' } option is used to specify the root directory for resolving the file path, in this case, it is set to the current directory.
});

app.post('/submit', (req, res) => {
    res.send(submit()); // submit() is a function that returns the HTML content for the submit page. We are calling this function and sending its return value as the response when the /submit route is accessed.
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


// sendfile only when it's html file