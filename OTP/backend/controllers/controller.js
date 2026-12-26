import { otpSchema } from "../models/User.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from 'crypto'

export const sendOtp = async(req,res)=>{
   
    try
    {
        let email = req.body.email;
        console.log(email)

        const otp = crypto.randomInt(1000,9999)
        console.log(otp)

        //store into database

        otpSchema.insertOne({email: email ,otp:otp, attempts : 0})

        sendEmail(email,otp)

        res.status(200).json({
            message : "Otp Sent Succesfully"
        })
    }
    catch(err){
        res.status(500).json({
            message : "Error  : "+ err
        })
    }
}

export const verify = async(req,res)=>{
    try 
    {
        //otpSchema.findOne({email:req.body.email})
        console.log(req.body.userOtp)
        let temp = await otpSchema.findOne({otp : req.body.userOtp})
        //console.log(temp)

        //Timer

        const otpArriveTime = new Date(temp.createdAt);

        if(!otpArriveTime)
        {
            res.status(200).json({
                messageValid: "Invalid OTP"
            })
        }
        // console.log(otpArriveTime.getSeconds())
        // console.log(otpArriveTime.getMilliseconds())

        let f = (otpArriveTime.getTime() ) + (1000 * 30)

        // console.log(f)
        let expiredTime = new Date(f)

        //console.log(expiredTime.getSeconds())
        let curr = new Date()
        if(curr.getTime() >  expiredTime.getTime())
        {
            res.status(500).json({
                message : "Time Limit expire !!!!"
            })
            return;
        }

        if(!temp)
        {
            res.status(200).json({
                messageValid: "Invalid OTP"
            })
        }
        else
        {
            res.status(200).json({
                messageValid: "Verficatiion succesfully"
            })
        }
    }
     catch (error) {
        res.status(500).json({
            message:"Error : " + error,
            messageValid : "Invalid OTP"
        })
    }
}