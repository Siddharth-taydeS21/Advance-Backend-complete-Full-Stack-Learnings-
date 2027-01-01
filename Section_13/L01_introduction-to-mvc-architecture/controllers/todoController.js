import { ObjectId } from "mongodb";
import fs from 'node:fs/promises'
import { AllTodos } from "../views/allTodos.js";

export const postATodo = async (req, res) => {
    const todo = req.body;
    try {
        await req.db.collection("todos").insertOne({...todo, compleated: todo.compleated || false});
        res.redirect('/todos')
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to create todo" });
    }
}

export const getAllTodos = async (req, res) => {
    try {
        const todos = await req.db.collection("todos").find().toArray();
        // const AllTodos = await fs.readFile('./views/allTodos.html', 'utf-8')
        res.send(AllTodos(todos))

    } catch (error) {
        res.status(500).json({ error: "Failed to fetch todos" });
    }
}

export const getATodoById = async (req, res) => {
    try {
        const todos = await req.db
            .collection("todos")
            .findOne({ _id: new ObjectId(req.params.id) });
        res.status(200).json(todos);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch todos" });
    }
}

export const updateATodo = async (req, res) => {
    const { id } = req.params;
    const updatedTodo = req.body;
    try {
        const result = await req.db
            .collection("todos")
            .updateOne({ _id: new ObjectId(id) }, { $set: updatedTodo });
        if (result.modifiedCount === 0) {
            return res.status(404).json({ error: "Not updated" });
        }
        res.status(200).json({ message: "Todo updated successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to update todo" });
    }
}

export const deleteATodo = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await req.db
            .collection("todos")
            .deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete todo" });
    }
}
