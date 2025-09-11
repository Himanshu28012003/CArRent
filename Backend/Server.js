
import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoute.js"
import ownerRouter from "./routes/ownerRoute.js";
import bookingRouter from "./routes/bookingRoute.js";



const app=express();
connectDB();

app.use(cors());
app.use(express.json());

const PORT=process.env.PORT || 5000;

app.get("/",(req,res)=>{
    res.send("serving backend");
})
app.use("/api/user" ,userRouter);
app.use("/api/owner",ownerRouter);
app.use("/api/booking",bookingRouter);
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    
})