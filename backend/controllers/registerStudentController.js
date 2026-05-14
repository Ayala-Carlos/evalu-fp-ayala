import studentsModel from "../models/students.js";
import bcrypt from "bcryptjs"
import crypto from "crypto"
import jsonwebtoken from "jsonwebtoken"
import {config} from "../config.js"
import nodemailer from "nodemailer"

const registerStudentsController = {}

registerStudentsController.register = async (req, res) => {
    try {
        const {
            name,
            lastName,
            email,
            password,
            birthdate,
            specialty_id,
            carnet,
            phone,
            isVerified,
            loginAttempts,
            timeOut
        } = req.body

        console.log("este es mi nombre: "+ name)

        const existingStudent = await studentsModel.findOne({email})

        if (existingStudent) {
            return res.status(400).json({message: "Student already exists"})
        }
        //2 - Encriptar contraseña
        const passwordHashed = await bcrypt.hash(password, 10)

        const newStudent = new studentsModel({
            name,
            lastName,
            email,
            password: passwordHashed,
            birthdate,
            specialty_id,
            carnet,
            phone,
            isVerified: isVerified || false,
            loginAttempts: loginAttempts || 0,
            timeOut: timeOut || 0
        })

        await newStudent.save()
        //3- generar el token
        const verificationCode = crypto.randomBytes(3).toString("hex")

        const tokenCode = jsonwebtoken.sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn: "15m"}
        );

        //4- Guardar cookie
        res.cookie("verifiationToken", tokenCode, {
            httpOnly: true,
            maxAge: 15 * 60 * 1000
        })

        //5- Configurar emvío de correo
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailoptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: `Para verificar la cuenta ingresa el código ${verificationCode}, expira en 15 minutos`
        }

        //6- Enviar correo
        transporter.sendMail(mailoptions, (error, info) => {
            if (error) {
                console.log("Error enviando email: error" + error)
                return res.status(500).json({message: "Error sending email"})
            }
            return res.status(200).json({message: "Email sent, verify your email"})
        })

    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"})
    }
}

// VERIFICAR EL CÓDIGO
registerStudentsController.verifyCode = async (req, res) => {
    try {
        const { verificationCodeRequest } = req.body;
        
        const token = req.cookies.verificationToken;
 
        // Validar si el token existe antes de intentar verificarlo
        if (!token) {
            return res.status(400).json({ message: "Verification session expired or not found" });
        }
 
        // Verificar el JWT
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)
        const { email, verificacionCode: storedCode } = decoded
 
        // Comparar códigos
        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Invalid code" })
        }
 
        // Si es correcto, actualizar usuario
        const student = await studentsModel.findOne({ email });
        if (!student) {
            return res.status(404).json({ message: "Customer not found" });
        }
 
        student.isVerified = true;
        await student.save();
 
        // Limpiar cookie y responder
        res.clearCookie("verificationToken")
        res.json({ message: "Email verified successfully" })
 
    } catch (error) {
        console.log("Error en verificación: " + error)
        
        // Manejar error específico de JWT expirado
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "The code has expired" });
        }
        
        return res.status(500).json({ message: "Internal server error" })
    }
}
 
export default registerStudentsController;