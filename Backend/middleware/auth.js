import jwt from "jsonwebtoken";
import {User} from "../models/User.js";

export const protect=async(req,res,next)=>{
    const token=req.headers.authorization;
    if(!token){
        res.json({
            success:false,
            message:"not authorise"
        })
    }
    try{
        const userId=jwt.verify(token,process.env.SECRET_KEY);
        if(!userId){
             res.json({
                success:false,
                message:"not authorise"
            })

        }
        req.user=await User.findbyId(userId).select("-password");
        next();


    }
    catch(error){
        res.json({
            success:false,
            message:"not authorise"
        })

    }
}