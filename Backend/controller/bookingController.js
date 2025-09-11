import Booking from "../model/Booking.js";
import Car from "../model/Car.js";

const checkAvailability = async (car,pickupDate,returnDate) => {
    const bookings = await Booking.find({
        car,
        pickupDate: { $lt: returnDate },
        returnDate: { $gt: pickupDate }
    });
    return bookings.length === 0;
}

//to check the availability of car
export const checkAvailabilityCar=async(req,res)=>{
    try{
        const{location ,pickupDate,returnDate}=req.body;
        const car=await Car.find({location,isAvailable:true});

        const availableCarsPromise=car.map(async(car)=>{
            const isAvailable=await checkAvailability(car._id,pickupDate,returnDate);
            return {...car.doc,isAvailable:isAvailable};
        })
        let availableCars=await Promise.all(availableCarsPromise);
        availableCars=availableCars.filter(car=>car.isAvailable===true);

        res.json({
            success:true,
            message:"car is available",
            availableCars
        })
    }
    catch(error){
        res.json({
            success:false,
            message:"not able to fetch",

        })
    }

}
//to book the car
export const BookingCar=async(req,res)=>{
    try{
        const {_id}=req.user;
        const {car,pickupDate,returnDate}=req.body;

        const isAvailable=await checkAvailability(car,pickupDate,returnDate);
        if(!isAvailable){
            return res.json({
                success:false,
                message:"car is not available",
            })
        }
        const carData=await Car.findbyId(car);

        const picked=new Date(pickupDate);
        const returned=new Date(returnDate);
        const  noOfDays=Math.ceil((returned-picked)/(1000*60*60*24))+1;
        const totalAmount=noOfDays*carData.rentPerDay;

        await Booking.create({car,owner:carData.owner,user:_id,pickupDate,returnDate,price});

        res.json({
            success:true,
            message:"car booked successfully",
        })


    }
    catch(error){
        res.json({
            success:false,
            message:"not able to book the car",

        })
    }
}
//to get all bookings of user
export const getUserBookings=async(req,res)=>{
    try{
        const {_id}=req.user;
        const booking=await Booking.find({user:_id}).populate("car").sorted({createdAt:-1});
        res.json({
            success:true,
            message:"user bookings fetched successfully",
            booking,
        })

    }
    catch(error){
        res.json({
            success:false,
            message:"not able to fetch the bookings",

        })
    }
}
//to get all bookings of owner
export const getOwnerBookings=async(req,res)=>{
    try{
        if(req.user.role!="owner"){
            res.json({
            success:false,
            message:"not authorized",

            })
        }
        const car=await Booking.find({owner:req.user_id}).populate("cars user").select("-user.password").sorted({createdAt:-1});
        res.json({
            success:true,
            car
        })
    }
    catch(error){
         res.json({
            success:false,
            message:"not able to get owner booking",

        })

    }
}
// change the status of booking
export const changeBookingStatus=async(req,res)=>{
    try{
        const {_id}=req.user;
        const{ bookingId,status}=req.body;

        const booking=await Booking.findbyId({bookingId});

        if(booking.owner.toString()!=_id.toString()){
             res.json({
            success:false,
            message:"not authorized",

            })

        }
        booking.status=status;
        await booking.save();
         res.json({
            success:true,
           message:"booking status updated"
        })
    }
     catch(error){
         res.json({
            success:false,
            message:error.message,

        })

    }
}