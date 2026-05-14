import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import studentRouter from "./routes/studentsRoutes.js";
import teacherRouter from "./routes/teachersRoutes.js";
import recoveryPasswordRoutes from "./routes/recoveryPasswordRoutes.js"

const app = express();

app.use(cors ({
    origin: ["https://localhost:5173", "http://localhost:5174"],
    credentials: true
}))

app.use(cookieParser());
app.use(express.json());
app.use("/api/students", studentRouter)
app.use("/api/teachers", teacherRouter)
app.use("/api/recoveryPassword", recoveryPasswordRoutes)

export default app;

