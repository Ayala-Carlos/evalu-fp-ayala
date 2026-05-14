import express from "express";
import teacherController from "../controllers/teachersController.js"

import teacherRegisterController from "../controllers/registerTeacherController.js"
import students from "../models/students.js";

const routes = express.Router();

routes.route("/")
.get(teacherController.getTeachers);

routes.route("/").post(teacherRegisterController.registerTeacher)

routes.route("/:id").put(teacherController.updateTeacher)
routes.route("/:id").delete(teacherController.deleteTeacher)

export default routes;
