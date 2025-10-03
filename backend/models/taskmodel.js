//Import mongoose ,which is an ODM (Object data modelling) library for mongo DB in node js 
const mongoose = require("mongoose");


//define the schema for task collection schema is a task collection that tells the mongo DB what fields and data type each task document will have
const taskSchema = new mongoose.Schema(
  {
    //title is a field a required string 
    title: {
      type: String, //datatype for these field is string
      required: true, //this means field is mandatory
    },
    description: {
      type: String, //data type for this field is string
    },
  },
  { timestamps: true }, //this automatically creates  createAt and UpdateAt field in document
);
//module.exports helps to access the model in other files
module.exports = mongoose.model("Task", taskSchema); //create the model name as a Task and taskschema is a blueprint its tells the Mongo DB what fields each document should have and once model created its gives access to built in mongoose methods like Task.create(),find(),findById(),findByIdAndUpdate()
