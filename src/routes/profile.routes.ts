import { Router } from "express";
import { ProfileController } from "../controllers/ProfileController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createProfileSchema, updateProfileSchema, deleteProfileSchema, findByIdProfileSchema } from "../validators/profile.validator";

const profileRouter = Router();
const profileController = new ProfileController();

profileRouter.use(verifyToken);

profileRouter.get("/", profileController.getProfiles.bind(profileController));
profileRouter.post("/", validate(createProfileSchema), profileController.create.bind(profileController));
profileRouter.get("/:id", validate(findByIdProfileSchema), profileController.findById.bind(profileController));
profileRouter.patch("/:id", validate(updateProfileSchema), profileController.update.bind(profileController));
profileRouter.delete("/:id", validate(deleteProfileSchema), profileController.delete.bind(profileController));

export default profileRouter;
