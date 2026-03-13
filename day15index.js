// // Top 30 NodeJS & ExpressJS Interview Q&A
// // 15 - Node & 15 ExpressJS

// 1. What is Node.js?

// Node.js is an open-source, cross-platform JavaScript runtime built on Google Chrome V8 JavaScript Engine that allows developers to run JavaScript on the server side.

// 2. What are the key features of Node.js?

// Asynchronous & Event-Driven

// Non-blocking I/O

// Single-threaded

// Highly scalable

// Uses JavaScript for backend

// 3. What is the Event Loop in Node.js?

// The Event Loop is the mechanism that allows Node.js to perform non-blocking operations by offloading operations to the system kernel and executing callbacks when tasks complete.

// 4. What is the difference between synchronous and asynchronous code?

// Synchronous

// Executes line by line

// Blocks execution

// Asynchronous

// Executes tasks in background

// Uses callbacks, promises, async/await

// Example:

// setTimeout(() => {
//  console.log("Async task");
// }, 1000);
// 5. What is npm?

// npm (Node Package Manager) is the default package manager for Node.js used to install and manage libraries.

// Example:

// npm install express
// 6. What are modules in Node.js?

// Modules are reusable blocks of code that can be exported and imported using:

// module.exports
// require()

// Example:

// const math = require('./math');
// 7. What is the difference between require() and import?
// require()	import
// CommonJS	ES Modules
// Synchronous	Asynchronous
// Used in older Node versions	Modern JS

// Example:

// import express from "express";
// 8. What is middleware in Node.js?

// Middleware functions execute during request-response cycle and can modify request or response objects.

// 9. What are streams in Node.js?

// Streams allow processing data in chunks instead of loading the whole file into memory.

// Types:

// Readable

// Writable

// Duplex

// Transform

// 10. What is the Buffer class?

// Buffer is used to handle binary data directly in memory.

// Example:

// const buf = Buffer.from("Hello");
// 11. What is package.json?

// package.json is a file that contains:

// project metadata

// dependencies

// scripts

// version

// Example:

// {
//  "name": "app",
//  "version": "1.0.0"
// }
// 12. What is callback hell?

// Callback hell occurs when multiple nested callbacks make code difficult to read.

// Example:

// fs.readFile(file1, () => {
//  fs.readFile(file2, () => {
//   fs.readFile(file3, () => {});
//  });
// });

// Solution:

// Promises

// Async/Await

// 13. What is a Promise?

// A Promise represents a future result of an asynchronous operation.

// States:

// Pending

// Fulfilled

// Rejected

// Example:

// fetchData()
//  .then(data => console.log(data))
//  .catch(err => console.log(err));
// 14. What is async/await?

// async/await is syntactic sugar over promises that makes asynchronous code look synchronous.

// Example:

// async function getData(){
//  const data = await fetchData();
//  console.log(data);
// }
// 15. What is clustering in Node.js?

// Clustering allows Node.js to create multiple worker processes to use multi-core CPUs and improve performance.

// 🔵 Top 15 Express.js Interview Questions with Answers
// 1. What is Express.js?

// Express.js is a minimal and flexible web framework for Node.js used to build APIs and web applications.

// 2. How do you install Express?
// npm install express
// 3. How do you create a basic Express server?
// const express = require('express');
// const app = express();

// app.get('/', (req,res)=>{
//  res.send("Hello World");
// });

// app.listen(3000);
// 4. What is middleware in Express?

// Middleware functions run between request and response.

// Example:

// authentication

// logging

// body parsing

// 5. What are the types of middleware?

// Application middleware

// Router middleware

// Error middleware

// Built-in middleware

// Third-party middleware

// 6. What is routing in Express?

// Routing determines how the application responds to client requests.

// Example:

// app.get('/users', (req,res)=>{
//  res.send("Users list");
// });
// 7. What is express.Router()?

// Router allows modular route handling.

// Example:

// const router = express.Router();
// router.get('/profile', handler);
// 8. What is req.params?

// req.params contains route parameters.

// Example:

// /user/:id
// req.params.id
// 9. What is req.query?

// Used to access query parameters.

// Example:

// /search?name=John
// req.query.name
// 10. What is req.body?

// Contains data sent in request body (POST/PUT).

// Requires middleware:

// app.use(express.json());
// 11. What is error-handling middleware?

// Example:

// app.use((err, req, res, next)=>{
//  res.status(500).send(err.message);
// });
// 12. What is CORS?

// Cross-Origin Resource Sharing (CORS) allows resources to be requested from different domains.

// Example:

// npm install cors
// 13. How do you serve static files?
// app.use(express.static('public'));
// 14. What is REST API in Express?

// REST APIs use HTTP methods:

// GET

// POST

// PUT

// DELETE

// Example:

// app.post('/users', createUser);

// 15. What is the difference between app.use() and app.get()?
// app.use()	app.get()
// For middleware	For GET routes
// Runs for all methods	Runs only for GET

// ✅ Summary

// Category	Questions
// Node.js	15
// Express.js	15
// Total	30