import express from "express"
import { BookingCar, changeBookingStatus, checkAvailabilityCar, getOwnerBookings, getUserBookings } from "../controller/bookingController";
import { protect } from "../middleware/auth";




const bookingRouter=express.Router();

bookingRouter.post("/check-availability",checkAvailabilityCar);
bookingRouter.post("/create",protect, BookingCar);
bookingRouter.get("/user",protect, getUserBookings);
bookingRouter.get("/owner",protect,getOwnerBookings );
bookingRouter.post("/change-status",protect, changeBookingStatus);

export default bookingRouter;





