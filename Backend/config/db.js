import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
    try{
        mongoose.connection.on("connected",()=>{
            console.log("Mongoose connected to db");
        })
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");

    }
    catch(err){
        console.log(err.message);
    }
        
    
}
export default connectDB;