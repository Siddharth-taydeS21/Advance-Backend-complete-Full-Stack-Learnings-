import express from "express";
import { deleteATodo, getAllTodos, getATodoById, postATodo, updateATodo } from "../controllers/todoController.js";

const router = express.Router();

router.route("/")
.get(getAllTodos)
.post(postATodo)

router.route("/:id")
.get(getATodoById)
.put(updateATodo)
.delete(deleteATodo)

export default router;
