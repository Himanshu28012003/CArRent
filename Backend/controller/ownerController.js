import imagekit from "../config/imageKit.js";
import { User } from "../models/User.js";
import {Car} from "../models/Car.js"
import fs from "fs";
import { Booking } from "../models/Bookings.js";

export const changeUserRole=async(req,res)=>{
    try{
        const {_id}=req.body;
        await User.findByIdAndUpdate(id, {role: "owner"});
        res.json({
            success:true,
            message:"now can give car "
        })
    }
    catch(error){
        res.json({
            success:false,
            message:"not able to change"
        })

    }
}
//to upload the car details


export const addCar=async(req,res)=>{
    try{
        const {_id}=req.user;
        let car=JSON.parse(req.body.carData);
        const imageFile=req.file

        const fileBuffer=fs.readFileSync(imageFile.path);
        const response=await imagekit.upload({
            file:fileBuffer,
            fileName:imageFile.originalname,
            folder:"\cars",
        })
        // For URL Generation, works for both images and videos
        var optamizedImageURL = imagekit.url({
            path : response.filePath,
            transformation : [
               {width : '1280'},
               {quality: 'auto'},
               {format: 'webp'}
            ]
        });
        const image=optamizedImageURL;
        await Car.create({...car,owner: _id,image});

        res.json({            
            success:true,
            message:"car added",
            response
        })


    }
    catch(error){
        res.json({
            success:false,
            message:"not able to add car"
        })

    }
}
//to get all cars of a particular owner

export const allCar=async(req,res)=>{
    try{
        const {_id}=req.user;
        const cars=await Car.find({owner:_id});

        res.json({
            success:true,
            message:"all cars",
            cars
        })


    }
    catch(error){
          res.json({
            success:false,
            message:"not able to add car"
        })
    }
}

export const toggleCarAvailability=async(req,res)=>{
    try{
        const {_id}=req.user;
        const {carId}=req.body;
        const car=await Car.findById({carId})

        if(car.owner.toString()!=_id.toString()){
            res.json({
                success:false,
                message:"give correct details"
            })
        }

        car.isAvaliable=!car.isAvaliable;
        await car.save();
        res.json({
            success:true,
            message:"correctly toggled"

        })

    }
     catch(error){
          res.json({
            success:false,
            message:"not able to toggle"
        })
    }
}
//delete the car

export const deleteCar=async(req,res)=>{
    try{
         const {_id}=req.user;
        const {carId}=req.body;
        const car=await Car.findById({carId})

        if(car.owner.toString()!=_id.toString()){
            res.json({
                success:false,
                message:"give correct details"
            })
        }
        car.owner=null;
        car.isAvaliable=false;
        await car.save();
        res.json({
            success:true,
            message:"deleted successfully"
        })
    }
     catch(error){
          res.json({
            success:false,
            message:"not able to delete"
        })
    }
}

//dashboard data

export const getDashboardData=async(req,res)=>{
    try{
        const {_id,role}=req.user;

        if(role!="owner"){
            res.json({
                success:false,
                message:"not admin"
            })
        }

        const car=await Car.find({owner:_id});
        const booking =await Booking.find({owner :_id}).populate("car").sort({createdAt:-1});

        const pendingBooking=await Booking.find({owner : _id  , status: "pending"});
        const completedBooking=await Booking.find({owner :_id ,status :"completed"});

        const monthlyRevenue =booking.slice().filter(booking => booking.status === "completed").reduce((acc, booking) => acc + booking.price, 0);

        const dashboardData={
            totalCars:car.length,
            totalBookings:booking.length,
            pendingBookings:pendingBooking.length,
            completedBookings:completedBooking.length,
            monthlyRevenue
        }
        res.json({
            success:true,
            dashboardData
        })

        // await car.save();
        res.json({
            success:true,
            message:"dashboard accessed"
        })

    }
     catch(error){
          res.json({
            success:false,
            message:"not able to access dashboard"
        })
    }
    

}

//to hange the image

export const updateUserImage=async(req,res)=>{
    try{
          const {_id}=req.user;
            const imageFile=req.file

        const fileBuffer=fs.readFileSync(imageFile.path);
        const response=await imagekit.upload({
            file:fileBuffer,
            fileName:imageFile.originalname,
            folder:"\cars",
        })
        // For URL Generation, works for both images and videos
        var optamizedImageURL = imagekit.url({
            path : response.filePath,
            transformation : [
               {width : '1280'},
               {quality: 'auto'},
               {format: 'webp'}
            ]
        });
        const image=optamizedImageURL;
        await User.findByIdAndUpdate(_id,{image});
        res.json({
            success:true,
            message:"image updated"
        })



    }
    catch(error){
        res.json({
            success:false,
            message:error.message
        })

    }
}