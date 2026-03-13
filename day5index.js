// Custom 404 Page with Middleware
// 404 Page Implementation ("Page Not Found", Custom message or HTML page)
// Express Middleware use
// res.status(404) is used to set the HTTP status code to 404 (Not Found) and res.sendFile() is used to send the custom 404 HTML page as a response to the client when a route is not found. This allows us to provide a user-friendly message or page to inform users that the requested resource could not be found on the server. By using middleware, we can handle 404 errors in a centralized way, ensuring that all unmatched routes are properly handled and providing a consistent experience for users when they encounter a 404 error.
// app.use is used to define middleware in Express. Middleware functions are functions that have access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle. In this case, we are using app.use() to define a middleware function that will handle 404 errors. This middleware will be executed when no other route matches the incoming request, allowing us to send a custom 404 page as a response to the client.


import express from 'express';
import path from 'path';
const app = express();
const PORT = 3004;

const filePath = path.resolve();

app.get('/', (req, res) => {   
    console.log(filePath); 
    res.sendFile(filePath+'/pages/day5home.html'); // res.sendFile() is used to send a file as a response to the client. It takes the absolute path of the file as an argument and sends the file content as the response. In this case, we are sending the content of the day5index.html file as the response when the home route is accessed. The { root: '.' } option is used to specify the root directory for resolving the file path, in this case, it is set to the current directory.
});

app.get('/about', (req, res) => {
    res.send('<h1>About Page!<h1>');
});

// Middleware for handling 404 errors
app.use((req, res) => {
    res.status(404).sendFile(filePath+'/pages/day5404.html'); // res.status(404) is used to set the HTTP status code to 404 (Not Found) and res.sendFile() is used to send the custom 404 HTML page as a response to the client when a route is not found.
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});