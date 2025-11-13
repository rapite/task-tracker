import express from 'express';
import { Task } from "../models/task.model.js";

const router = express.Router();

// create tasks
router.post("/", async (req, res, next) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    }
    catch (error) { next(error) }
})

//get all tasks
router.get("/", async (req, res, next) => {
    try {
       const tasks = await Task.find({});

       return res.status(200).json({
        count: tasks.length,
        data: tasks,
       })
    }
    catch (err) { next(err) }
})

// read tasks
router.get("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);

        if (!task) return res.status(404).json({ message: "Task not found" });
        return res.status(200).json(task);
    } catch (err) { next(err);}
})

// update tasks
router.patch("/:id", async(req,res,next)=>{
    try{
        const { title, description, status, dueDate } = req.body; 

        const updates = {};
        if ( title !== undefined) updates.title = title;
        if ( description !== undefined) updates.description = description;
        if ( status !== undefined) updates.status = status;
        if ( dueDate !== undefined) updates.dueDate = dueDate;

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true}
        )

        if (!updatedTask) {
            return res.status(404).json({message: "Task not found"});
        }

        res.status(200).json(updatedTask);
    }
    catch( err ) {next(err)}
})

// delete tasks
router.delete("/:id", async(req, res, next) => {
    try {
        const { id } = req.params;
        
        const task = await Task.findByIdAndDelete(id);

        if  (!task) {
            return res.status(404).json({message: "Task not found"});
        }

        return res.status(200).send({ message: "Task deleted successfully" })

    } catch (err) { next(err) }
})

export default router