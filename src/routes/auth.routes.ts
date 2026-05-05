import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { validate } from "../utils/validate.request";
import { loginSchema, registerSchema } from "../validators/auth.validator";

const authRouter = Router();

// Inyección de dependencias (instanciación del controlador)
const authController = new AuthController();

authRouter.post("/login", validate(loginSchema), authController.login.bind(authController));
authRouter.post("/register", validate(registerSchema), authController.register.bind(authController));

export default authRouter;
