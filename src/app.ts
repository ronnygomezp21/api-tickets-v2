import express, { Application, Request, Response } from "express";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.middleware";
import authRouter from "./routes/auth.routes";
import ticketRouter from "./routes/ticket.routes";
import moduleRouter from "./routes/module.routes";
import optionRouter from "./routes/option.routes";
import profileRouter from "./routes/profile.routes";
import profileOptionRouter from "./routes/profile-options.routes";
import userRouter from "./routes/user.routes";
import commentRouter from "./routes/comment.routes";

export const createApp = (): Application => {
  const app: Application = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/", (req: Request, res: Response) => {
    res.json({ message: "Welcome to the Tickets API" });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/tickets", ticketRouter);
  app.use("/api/modules", moduleRouter);
  app.use("/api/options", optionRouter);
  app.use("/api/profiles", profileRouter);
  app.use("/api/profile-options", profileOptionRouter);
  app.use("/api/users", userRouter);
  app.use("/api/comments", commentRouter);

  app.use(errorMiddleware);

  return app;
};
