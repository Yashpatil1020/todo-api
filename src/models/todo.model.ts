import mongoose ,{Document} from "mongoose";

interface todoSchemaI extends Document{
    todoName:string;
}
const todoSchema= new mongoose.Schema<todoSchemaI>({
    todoName:{
        type:String,
        required:true,
        trim:true,
    }
},{timestamps:true});

export const Todo= mongoose.model<todoSchemaI>("ToDo", todoSchema);