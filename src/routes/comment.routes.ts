import { Router } from "express";
import { CommentController } from "../controllers/CommentController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createCommentSchema, getCommentsByTicketIdSchema } from "../validators/comment.validator";

const commentRouter = Router();
const commentController = new CommentController();

commentRouter.use(verifyToken);

commentRouter.get("/:id", validate(getCommentsByTicketIdSchema), commentController.getCommentsByTicketId.bind(commentController));
commentRouter.post("/", validate(createCommentSchema), commentController.create.bind(commentController));

export default commentRouter;
