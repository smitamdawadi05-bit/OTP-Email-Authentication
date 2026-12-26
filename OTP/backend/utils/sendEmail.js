import nodemailer from 'nodemailer';
import dotenv from 'dotenv'

dotenv.config({path: "./.env"})



export const sendEmail = async(email,otp)=>{

    //console.log(process.env)

        const transporter = await nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        }
    });

    



    await transporter.sendMail({
        from:`Auth App <${process.env.EMAIL_USER}>`,
        to : email,
        subject : "To share OTP",
        text: 'Verify your OTP',
        html : `
            <h1>Your OTP is ${otp}</h1>
            <p>Your OTP will be delete from 30 seconds</p>    
        `
    })


    
}
