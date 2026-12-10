import mongoose from "mongoose";

export const dbconnect= async ()=>{
    try {
        const MONGO_URI=process.env.MONGO_URI;
        if(!MONGO_URI){
            process.exit(1);
        }
        await mongoose.connect(MONGO_URI);
        console.log(`DB Connected Successfully`);
    } catch (error) {
        if(error instanceof Error){
            console.log(`Error is ${error.message}`);
            process.exit(1);
        } else{
            console.log(`Unknown error`,error);
            process.exit(1);
        }
    }
}