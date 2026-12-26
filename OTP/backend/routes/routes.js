import { Router } from "express";
import { sendOtp, verify } from "../controllers/controller.js";

const router = Router()

router.post('/otp',sendOtp);
router.post('/otpverify',verify);

export default router
