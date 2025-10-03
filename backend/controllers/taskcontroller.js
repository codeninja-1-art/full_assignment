//Import the Task Model from models folder
const taskmodel = require("../models/taskmodel");

//Import the mongoose to Validate MongoDB Object IDs
const mongoose = require("mongoose");

//create the task post API
const createTask = async (req, res) => { //create async Route Handler named create task express gives you the incoming request and response object  use to reply
  const { title, description } = req.body; //object Destructuring
  try {
    const task = await taskmodel.create({ title, description });
    res.status(201).json(task);//success HTTP Response
  } catch (e) {
    res.status(400).json({ error: e.message });//Bad Request HTTP response
  }
};

//To Get All Tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await taskmodel.find({});//find the all task model from mongo DB 
    res.status(200).json(tasks);//if all retrive correct send the  success Http Response
  } catch (e) {
    res.status(400).json({ error: e.message });//if its fault in request or DB fetching issue its send the error message and Bad Request HTTP Response
  }
};

//To-Get-The-SingleTask
const getSingleTask = async (req, res) => { //define the asynchronus function
  const { id } = req.params; //object destructuring Extracts value from req.params route parameter from Request URL
  if (!mongoose.Types.ObjectId.isValid(id)) { //Validation step its chck validation of ID Mongo DB object ID
    return res.status(404).json({error: "Task not Found"});//if its invalid its return JSON error messgae 
  }

  try {
    const singleTask = await taskmodel.findById(id);//mongoose findBtId method search perticular Id in task collection
    res.status(200).json(singleTask);//send back HTTP 200 and send the object to the client as a JOSON Format
  } catch (e) {
    res.status(400).json({ error: e.message });//if its catches any errors send the Bad Request and send the error in JSON Format
  }
};

//To- Update a Task-PATCH
const updateTask=async(req,res)=>{//Defining the function as asynchronous because it will interact with the database which returns promises
    const { id } = req.params; //object destructuring pull the ID parameter request from the URL
  if (!mongoose.Types.ObjectId.isValid(id)) { //its validate provided ID is mongo DB Object ID 
    return res.status(404).json({ message: "Task not Found" });//if invalid send the Bad request HTTP response as 404 and return the JSON error message
  }

  try{
    const task = await taskmodel.findByIdAndUpdate({ // mongoose findByIdUpdate finds document with _id matching id
        _id:id //match the mongoDB document where the ID field equals the value stored in variable id
    },
    {
        ...req.body //spread syntax copies all field sent in the request body and put them in a new object for mongo db to update
    })
    res.status(200).json(task);//if all done corrctly its return success HTTP response and message
  }catch(e){
    res.status(400).json({error:e.message}) //if there any fault its return the Bad Request HTTP Status
  }
}

//Delete Task
const deleteTask=async (req,res)=>{ //define the function as a asynchronous 
    const { id } = req.params; //object destructuring pull the id from request URL
  if (!mongoose.Types.ObjectId.isValid(id)) {  //check given ID valid MOngoDB Object ID format
    return res.status(404).json({error: "Task not Found"});//return stop further excecution responds immediately with 404 status
  }
  try{
    const task=await taskmodel.findByIdAndDelete(id);//its ask the mongo DB to find the document with that _id and delete it
    res.status(200).json("Data Deleted Successfully")//deletion succeed send success response HTTP status
  }catch(e){
    res.status(400).json({error:e.message});//if there is any error message in JSON format send 400 bad request
  }
};

//Export all controller function as a single object so they can be access in other files
module.exports = { createTask, getTasks, getSingleTask ,updateTask,deleteTask};
