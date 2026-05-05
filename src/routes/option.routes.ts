import { Router } from "express";
import { OptionController } from "../controllers/OptionController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createOptionSchema, updateOptionSchema, deleteOptionSchema, findByIdOptionSchema } from "../validators/option.validator";

const optionRouter = Router();
const optionController = new OptionController();

optionRouter.use(verifyToken);

optionRouter.get("/", optionController.getOptions.bind(optionController));
optionRouter.post("/", validate(createOptionSchema), optionController.create.bind(optionController));
optionRouter.get("/:id", validate(findByIdOptionSchema), optionController.findById.bind(optionController));
optionRouter.patch("/:id", validate(updateOptionSchema), optionController.update.bind(optionController));
optionRouter.delete("/:id", validate(deleteOptionSchema), optionController.delete.bind(optionController));

export default optionRouter;
