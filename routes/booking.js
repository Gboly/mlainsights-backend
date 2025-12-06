import express from "express";
import { sendBookingInfo } from "../controllers/booking.js";

const router = express.Router();

router.post("/", sendBookingInfo);

export default router;
