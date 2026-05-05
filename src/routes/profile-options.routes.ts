import { Router } from "express";
import { ProfileOptionController } from "../controllers/ProfileOptionController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createProfileOptionSchema, updateProfileOptionSchema, deleteProfileOptionSchema, findByIdProfileOptionSchema } from "../validators/profile-option.validator";

const profileOptionRouter = Router();
const profileOptionController = new ProfileOptionController();

profileOptionRouter.use(verifyToken);

profileOptionRouter.get("/", profileOptionController.getProfileOptions.bind(profileOptionController));
profileOptionRouter.post("/", validate(createProfileOptionSchema), profileOptionController.create.bind(profileOptionController));
profileOptionRouter.get("/:id", validate(findByIdProfileOptionSchema), profileOptionController.findById.bind(profileOptionController));
profileOptionRouter.patch("/:id", validate(updateProfileOptionSchema), profileOptionController.update.bind(profileOptionController));
profileOptionRouter.delete("/", validate(deleteProfileOptionSchema), profileOptionController.delete.bind(profileOptionController));

export default profileOptionRouter;
