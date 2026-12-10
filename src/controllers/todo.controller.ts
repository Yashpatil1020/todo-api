import {Request,Response} from 'express';
import { Todo } from '../models/todo.model';
import { ApiSuccsessResponse } from '../types/apiSuccessResponse.types';
import { APIErrorResponse } from '../types/apiErrorResponse';
;

export const createTodo= async(req:Request,res:Response):Promise<void>=>{
    try {
        const todoName=req.body;
        if(!todoName){
            res.status(400).json({
                success:false,
                message:"Please Write your todo"
            } as APIErrorResponse)

        }
        const newTodo= await Todo.create({
            todoName:todoName,
        });
        res.status(201).json({
            success:true,
            message:"Successfully created task",
            data:newTodo
        } as ApiSuccsessResponse <typeof newTodo>)
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        } as APIErrorResponse)
    }
}
export const getTodos= async(req:Request, res:Response):Promise<void>=>{
    try {
        const allTodos= await Todo.find({})
            res.status(200).json({
            success:true,
            message:"Successfully fetched task",
            data:allTodos
        } as ApiSuccsessResponse <typeof allTodos>)
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        } as APIErrorResponse)
    }
}

export const deleteTodo= async(req:Request, res:Response):Promise<void>=>{
    try {
        const {todoId}= req.params;
        if(!todoId){
            res.status(400).json({
                success:false,
                message:"Something Went Wrong"
            } as APIErrorResponse)
        }
        const deleteTodo= await Todo.findByIdAndDelete(todoId);
         res.status(200).json({
            success:true,
            message:"Successfully deleted task",
            data:deleteTodo
        } as ApiSuccsessResponse <null>)
    } catch (error) {
         console.log(error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        } as APIErrorResponse)
    }
}