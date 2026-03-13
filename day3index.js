// Render HTML File In Express

// use res.send() to send/serve HTML content directly
// import NodeJS path module for the file path
// Store HTML in index.html
// use path.join(__dirname, 'index.html') or path.resolve(__dirname, 'index.html') to get the absolute path of the HTML file
// ssend file in response

import express from 'express';
import path from 'path';

const app = express();
const PORT = 3003;

// Home Route

app.get('/', (req, res) => {
    // res.sendFile(path.join(__dirname, 'day3index.html')); //error __dirname is not defined in ES module, we can use import.meta.url to get the current file URL and then use path.dirname to get the directory name
    const filepath = path.resolve("day3index.html");
    res.sendFile(filepath); // res.sendfile is used to send response & we can also use path.resolve to get the absolute path of the HTML file, it will resolve the path relative to the current working directory (process.cwd()) 
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// res.sendFile() is used to send a file as a response to the client. It takes the absolute path of the file as an argument and sends the file content as the response. In this case, we are sending the content of the index.html file as the response when the home route is accessed.
// res.sendFile is used when we import/export from other file.