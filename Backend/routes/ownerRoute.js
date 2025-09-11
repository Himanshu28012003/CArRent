import express from "express"
import { addCar, allCar, changeUserRole, deleteCar, getDashboardData, toggleCarAvailability, updateUserImage } from "../controller/ownerController.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const ownerRouter=express.Router();

ownerRouter.post("/role",protect,changeUserRole);
ownerRouter.post("/add",upload.single("image"),protect,addCar);
ownerRouter.get("/getall",protect,allCar);
ownerRouter.post("/toggle",protect,toggleCarAvailability);
ownerRouter.post("/deletecar",protect,deleteCar);
ownerRouter.get("/dashboard",protect,getDashboardData);
ownerRouter.post("/update-image",upload.single("image"),protect,updateUserImage);









export default ownerRouter;