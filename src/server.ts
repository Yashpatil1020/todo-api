import express from 'express';
import dotenv from 'dotenv';
import { dbconnect } from './config/dbConnection';
import routes from './routes/todo.routes';
import cors from 'cors';
dotenv.config();

const app=express();
const PORT =process.env.PORT;

app.use(cors);

app.use(express.json());

app.use("/api/v1",routes);

dbconnect();

app.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`);
    
})