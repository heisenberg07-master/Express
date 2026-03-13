// GET & POST API in Express.js

// 1) Get API with query - app.get() is used to handle GET requests, which are typically used for retrieving data or rendering pages. In this example, we are using app.get() to serve the home page and the about page when the respective routes are accessed. 
import express from 'express';
const app = express();
const PORT = 3005;

// middleware start / to parse JSON request bodies
app.use(express.json()); // express.json() is a built-in middleware function in Express that parses incoming JSON requests and puts the parsed data in req.body. This allows us to easily access the data sent in the request body when handling POST requests.

app.get('/', (req, res) => {
    res.send('<h1>Home Page!<h1>');
});

app.get('/about', (req, res) => {
    res.send('<h1>About Page!<h1>');
});

// query parameters - app.get('/search', (req, res) => { ... }) is used to handle GET requests to the /search route. Inside the route handler, we are using req.query to access the query parameters sent in the URL. In this case, we are destructuring the item parameter from req.query to get the value of the item query parameter when the /search route is accessed. We then send a response back to the client that includes the value of the item query parameter.
app.get('/search', (req, res) => {
    const {item} = req.query; // req.query is used to access the query parameters sent in the URL. In this case, we are destructuring the item parameter from req.query to get the value of the item query parameter when the /search route is accessed.
    res.send(`You searched for: ${item}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


// 2) Post API also used to create data & form submit / means to send data to the server, typically for creating or updating resources. In Express.js, you can use app.post() to handle POST requests. When a client sends a POST request to the specified route, the server can process the data sent in the request body and respond accordingly. In this example, we are using app.post() to handle POST requests to the /submit route. We are also using express.json() middleware to parse incoming JSON requests and access the data sent in the request body through req.body. When a POST request is made to the /submit route with JSON data, we can access that data and send a response back to the client confirming that the data was received successfully.

// Post API with body

import express from 'express';
const app = express();
const PORT = 3005;

app.use(express.json()); // express.json() is a built-in middleware function in Express that parses incoming JSON requests and puts the parsed data in req.body. This allows us to easily access the data sent in the request body when handling POST requests.

app.get('/', (req, res) => {
    res.send('<h1>Home Page!<h1>');
});

app.get('/about', (req, res) => {
    res.send('<h1>About Page!<h1>');
});

app.post('/users', (req, res) => {
    const {name, email} = req.body; // req.body is used to access the data sent in the request body when handling POST requests. In this case, we are destructuring the name and email properties from req.body to get the values of the name and email fields sent in the POST request to the /submit route.
    res.send(`Data received successfully! Name: ${name}, Email: ${email}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});