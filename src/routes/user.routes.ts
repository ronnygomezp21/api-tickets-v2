import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createUserSchema, updateUserSchema, deleteUserSchema, findByIdUserSchema } from "../validators/user.validator";

const userRouter = Router();
const userController = new UserController();

userRouter.use(verifyToken);

userRouter.get("/", userController.getUsers.bind(userController));
userRouter.post("/", validate(createUserSchema), userController.create.bind(userController));
userRouter.get("/:id", validate(findByIdUserSchema), userController.findById.bind(userController));
userRouter.patch("/:id", validate(updateUserSchema), userController.update.bind(userController));
userRouter.delete("/:id", validate(deleteUserSchema), userController.delete.bind(userController));

export default userRouter;
