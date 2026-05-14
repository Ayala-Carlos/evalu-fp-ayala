import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto"; 
import nodemailer from "nodemailer";
import HTMLRecoveryEmail from "./utils/sendMailRecovery.js";
 
import {config} from "../config.js";
 
import studentModel from "../models/students.js"
 
const recoveryPasswordStudentController = {};
 
//Primera pantalla para recuperar contraseña
recoveryPasswordStudentController.requestCode = async (req, res) => {
    try{
 
        const {email} = req.body;
 
        const userFound = await studentModel.findOne({email});
 
        if(!userFound){
            return res.json({message: "User not found"})
        }
 
        const code = crypto.randomBytes(3).toString("hex")
 
         const token = jsonwebtoken.sign(
            {email, code, userType: "student", verified: false},
            config.JWT.secret,
            {expiresIn: "15m"},
         );
 
         res.cookie("recoveryCookie", token, {maxAge: 15 * 60 * 1000});
 
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: config.email.user_email,
                    pass: config.email.user_password
                }
            });
 
            const mailOptions = {
                from: config.email.user_email,
                to: email,
                subject: "Correo de recuperación de contraseña",
                body: "Este correo es para recuperar tu contraseña",
                html: HTMLRecoveryEmail(code)
            };
 
            transporter.sendMail(mailOptions, (error, info) => {
                if(error){
                    console.log("error "+ error);
                    return res.status(500).json({message: "Error sending email"})
                }
                return res.status(200).json({message: "Verification code sent to email"})
            });
 
 
 
    }catch(error){
        console.log("Error en el servidor "+ error);
        return res.status(500).json({message: "Server error"})
    }
};
 
recoveryPasswordStudentController.verifyCode = async (req, res) => {
    try{
        const {codeRequest} = req.body;
 

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
 
        if(codeRequest !== decoded.code){
            return res.status(400).json({message: "Invalid code"})
        }
 
        const newToken = jsonwebtoken.sign(
            {email: decoded.email, code: decoded.code, userType: decoded.userType, verified: true},
            config.JWT.secret,
            {expiresIn: "15m"}
        );
        res.cookie("recoveryCookie", newToken, {maxAge: 15 * 60 * 1000});
        return res.status(200).json({message: "Code verified"})
    }
    catch(error){
        console.log("Error en el servidor "+ error);
        return res.status(500).json({message: "Server error"})
    }
};
 
recoveryPasswordStudentController.newPassword = async (req, res) => {
    try{
 
        const {newPassword, confirmePassword} = req.body;
 
        if(newPassword !== confirmePassword){
            return res.status(400).json({message: "Passwords do not match"})
        }
 
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
 
        if(!decoded.verified){
            return res.status(400).json({message: "Code not verified"})
        }
 
        const passwordHash = await bcrypt.hash(newPassword, 10);
 
        await studentModel.findOneAndUpdate(
            {email: decoded.email},
            {password: passwordHash}
        );
 
        //Eliminar la cookie
        res.clearCookie("recoveryCookie");
        return res.status(200).json({message: "Password updated successfully"})
 
    }catch(error){
        console.log("Error en el servidor "+ error);
        return res.status(500).json({message: "Server error"})
 
    }
};
 
export default recoveryPasswordStudentController;
 