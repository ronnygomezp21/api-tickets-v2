import { Router } from "express";
import { ModuleController } from "../controllers/ModuleController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createModuleSchema, updateModuleSchema, deleteModuleSchema } from "../validators/module.validator";

const moduleRouter = Router();
const moduleController = new ModuleController();

moduleRouter.use(verifyToken);

moduleRouter.get("/", moduleController.getModules.bind(moduleController));
moduleRouter.post("/", validate(createModuleSchema), moduleController.create.bind(moduleController));
moduleRouter.patch("/:id", validate(updateModuleSchema), moduleController.update.bind(moduleController));
moduleRouter.delete("/:id", validate(deleteModuleSchema), moduleController.delete.bind(moduleController));

export default moduleRouter;
