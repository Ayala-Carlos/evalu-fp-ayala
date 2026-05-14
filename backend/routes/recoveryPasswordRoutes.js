import express from "express"
import recoveryPasswordStudentController from "../controllers/recoveryPasswordStudentController.js"
import recoveryPasswordTeacherController from "../controllers/recoveryPasswordTeacherController.js"

const routes = express.Router();

routes.route("/requestCode", recoveryPasswordStudentController.requestCode);
routes.route("/verifiedCode", recoveryPasswordStudentController.verifyCode);
routes.route("/newPassword", recoveryPasswordStudentController.newPassword);


routes.route("/requestCode", recoveryPasswordTeacherController.requestCode);
routes.route("/verifiedCode", recoveryPasswordTeacherController.verifyCode);
routes.route("/newPassword", recoveryPasswordTeacherController.newPassword);

export default routes;



