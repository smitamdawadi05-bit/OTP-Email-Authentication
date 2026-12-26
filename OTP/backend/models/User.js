import mongoose from 'mongoose'
import { type } from 'node:os'


console.log("Hello User")

mongoose.connect('mongodb://localhost:27017/test')

const OtpSchema = new mongoose.Schema({
    
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true,
        index:true
    },
    otp:{
        type:String,
        required:true
    }
    ,
    attempts: {
        type: Number,
        default: 0,
    },
},{
    timestamps:true
})


export const otpSchema = mongoose.model("Otp",OtpSchema)