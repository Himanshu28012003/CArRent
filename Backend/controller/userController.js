import {User} from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
//generate token
const generateToken=(userid)=>{
    const payload={userid};
    return jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"7d"});
}

export const registerUser=async(req,res)=>{
    try{
        
        const{name,email,password}=req.body;
        if(!name|| !email|| !password || password.length<8){
            return res.json({
                message:"pls provide the info",
                success:false,
            })
        }
        const userExist=await User.findOne({email});
        if(userExist){
            return res.json({
                message:"user already exist",
                success:false,

            })
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({name,email,password:hashedPassword});
        const token=generateToken(user._id.toString());
        res.json({
            success:true,
            token,
            data:user,
            message:"user registered successfully",
        })


    }

    
    catch(error){
        // console.log(error.message);
        res.json({
            message:"user registration failed",
            success:false,
        })
        
    }

}
export const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            res.json({
                success:true,
                message:"user not found",
            })
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            res.json({
                message:"invalid credentials",
                success:false
            })
        }
          const token=generateToken(user._id.toString());
        res.json({
            message:"login succesfully",
            token,
            success:true,
        })
    }
    catch(error){
          console.log(error.message);
            res.json({
            message:"user login failed",
            success:false,
        })
    }
}
export const getUser=async(req,res)=>{
    try{
        const {user}=req;
        res.json({
            success:true,
            user,
        })

    }
    catch(error){
        console.log(error.message);
            res.json({
            message:"user data not fetched",
            success:false,
        })

    }
}