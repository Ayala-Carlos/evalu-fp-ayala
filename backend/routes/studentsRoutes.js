import express from "express";
import studentController from "../controllers/studentsController.js"

import studentRegisterController from "../controllers/registerStudentController.js"
import registerStudentsController from "../controllers/registerStudentController.js";

const routes = express.Router();

routes.route("/")
.get(studentController.getStudents).post(studentRegisterController.register)
routes.route("/verify").post(registerStudentsController.verifyCode)

routes.route("/:id").put(studentController.updateStudent)
routes.route("/:id").delete(studentController.deteleStudent)

export default routes;
