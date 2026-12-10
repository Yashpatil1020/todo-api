import  express  from "express";
import { createTodo, deleteTodo, getTodos } from "../controllers/todo.controller";
const router=express.Router();

router.post("/create-todo", createTodo);
router.get("/get-alltodo",getTodos);
router.delete("delete-todo/:todoId", deleteTodo);

export default router;