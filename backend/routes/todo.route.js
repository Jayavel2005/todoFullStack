import { Router } from "express";
import Todo from "../model/todoModel.js";

const router = Router();

// GET all tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await Todo.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE task
router.post("/", async (req, res) => {
    try {
        const { task } = req.body;
        if (!task) {
            return res.status(400).json({ message: "Task is required" });
        }

        const newTask = await Todo.create({ task });
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE task (partial)
router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { task} = req.body;

        const updatedTask = await Todo.findByIdAndUpdate(
            id,
            {
                ...(task !== undefined && { task })
            }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE task
router.delete("/:id", async (req, res) => {
    try {
        const deletedTask = await Todo.findByIdAndDelete(req.params.id);

        if (!deletedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ message: "Task deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
