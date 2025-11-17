const taskModel =require("../models/taskModel")
createTask = async (req,res)=>{
    try{
        const{title,description}=req.body;
        if (!title){
            return res.status(400).json({message:"Title is required"});
        }
        const task=await taskModel.create({title,description});
        res.status(201).json(task);
    }catch(error){
        console.log("error creating task",error);
        res.status(500).json({message:"Server error"});
    }
}
module.exports = {
    createTask, 
};