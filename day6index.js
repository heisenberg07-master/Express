// Add & Serve CSS Files / using css in express
// static files are files that are not generated dynamically by the server, but are instead served as they are stored on the server. Examples of static files include CSS files, JavaScript files, images, and HTML files. In Express, you can use the express.static middleware to serve static files from a specified directory. This allows you to easily serve CSS files and other static assets to clients without having to define individual routes for each file.
// static files folder - public (css, js, images)
// middleware - express.static('public') - it will serve the static files from the public folder, so we can access the css file in the HTML file using the relative path (e.g., <link rel="stylesheet" href="/styles.css">) without needing to specify the full path to the file. The express.static middleware will handle the request for the CSS file and serve it from the public directory when requested by the client.
// send file in response - res.sendFile() is used to send a file as a response to the client. It takes the absolute path of the file as an argument and sends the file content as the response. In this case, we are sending the content of the day6index.html file as the response when the home route is accessed. The { root: '.' } option is used to specify the root directory for resolving the file path, in this case, it is set to the current directory.

import express from 'express';
import path from 'path';
const app = express();
const PORT = 3004;

const filePath = path.resolve();

// Middleware to serve static files from the 'public' directory
app.use(express.static('public')); // express.static middleware is used to serve static files from the 'public' directory. This allows us to access CSS files and other static assets in the HTML file using relative paths without needing to specify the full path to the file.

app.get('/', (req, res) => {   
    console.log(filePath); 
    res.sendFile(filePath+'/pages/day6index.html'); // res.sendFile() is used to send a file as a response to the client. It takes the absolute path of the file as an argument and sends the file content as the response. In this case, we are sending the content of the day5index.html file as the response when the home route is accessed. The { root: '.' } option is used to specify the root directory for resolving the file path, in this case, it is set to the current directory.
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
