//imports express the framework that makes building HTTP servers 
const express = require("express");
//load environment variables from a .env file into process.env
require("dotenv").config();
//the library that connects Node.Js to Mongo.Db
const mongoose = require("mongoose");

//import the route
const taskroutes = require("../routes/taskRoute");
//creates the express app instance
const app = express();
//read the port number from .env or defaults to 4000
const PORT = process.env.PORT || 4000;

//middlewear for reach the Json file
app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  console.log(`Path: ${req.path} Method: ${req.method}`);
  next();
});


//base route
app.use("/api/tasks", taskroutes);

mongoose
  .connect(process.env.MONGO_URI) //connect the Mongo DB using .env MONGO_URI
  .then(() => {
    app.listen(PORT, () => {
      console.log(`DB connected & Server running on port ${PORT}`);//IF CONNECTS successfully starts the server on port and print the message
    });
  })
  .catch((error) => console.log(error));
