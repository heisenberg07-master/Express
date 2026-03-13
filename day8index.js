// PUT, PATCH & DELETE API in Express.js

// Temporary in memory data
// PUT:- Update in existing data, if data is not exist then create new data
// PATCH:- Update in existing data, if data is not exist then it will not create new data
// DELETE:- To delete data/remove a user based on the provided identifier (e.g., user ID). When a DELETE request is made to the specified route, the server can process the request and remove the corresponding data from the database or in-memory storage. In this example, we are using app.delete() to handle DELETE requests to the /users/:id route. We are also using express.json() middleware to parse incoming JSON requests and access the data sent in the request body through req.body. When a DELETE request is made to the /users/:id route with a specific user ID, we can access that ID and send a response back to the client confirming that the user was deleted successfully.
// Test with Postman or Thunder Client

import express from 'express';
const app = express();
const PORT = 3005;

app.use(express.json()); // express.json() is a built-in middleware function in Express that parses incoming JSON requests and puts the parsed data in req.body. This allows us to easily access the data sent in the request body when handling POST requests.

let users = [
    {id: 1, name: 'John Doe', age:22},
    {id: 2, name: 'Jane Doe', age:25},
    {id: 3, name: 'Bob Smith', age:30}
]

app.get('/users', (req, res) => {
    res.json(users); // res.json() is used to send a JSON response to the client. In this case, we are sending the users array as a JSON response when the home route is accessed.
});

app.post('/users', (req, res) => {
    const newUser = {id: Date.now(), ...req.body}; // req.body is used to access the data sent in the request body when handling POST requests. In this case, we are assigning the entire request body to the newUser variable, which allows us to create a new user based on the data sent in the POST request to the /users route.
    users.push(newUser);    
    res.status(201).json(newUser); // res.status(201) is used to set the HTTP status code to 201 (Created) and res.json() is used to send a JSON response to the client. In this case, we are sending the newly created user as a JSON response when a POST request is made to the /users route.
});

app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id); // req.params is used to access the route parameters sent in the URL. In this case, we are parsing the id parameter from req.params to get the user ID when a PUT request is made to the /users/:id route.
    const index = users.findIndex(user => user.id === userId);
    if(index !== -1){
        users[index] = {id: userId, ...req.body};
        res.json(users[index]);
    } else {
        const newUser = {id: userId, ...req.body};
        users.push(newUser);
        res.status(201).json(newUser);
    }
});

app.patch('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id); // req.params is used to access the route parameters sent in the URL. In this case, we are parsing the id parameter from req.params to get the user ID when a PATCH request is made to the /users/:id route.
    const index = users.findIndex(user => user.id === userId);
    if(index !== -1){
        users[index] = {...users[index], ...req.body};
        res.json(users[index]);
    } else {
        res.status(404).json({message: 'User not found'});
    }
});

app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const index = users.findIndex(user => user.id === userId);
    if(index !== -1){
        const deletedUser = users.splice(index, 1);
        res.json(deletedUser[0]);
    } else {
        res.status(404).json({message: 'User not found'});
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


