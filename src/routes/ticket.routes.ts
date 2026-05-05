import { NextFunction, Router } from "express";
import { TicketController } from "../controllers/TicketController";
import { verifyToken } from "../middlewares/auth.middleware";
import { validate } from "../utils/validate.request";
import { createTicketSchema, updateTicketSchema } from "../validators/ticket.validator";
import { validateRoleUpdateTicket } from "../middlewares/role.middleware";

const ticketRouter = Router();
const ticketController = new TicketController();

ticketRouter.use(verifyToken);

ticketRouter.get("/", ticketController.getTickets.bind(ticketController));
ticketRouter.post("/", validate(createTicketSchema), ticketController.createTicket.bind(ticketController));
ticketRouter.patch("/:id/status", validateRoleUpdateTicket, validate(updateTicketSchema), ticketController.updateTicket.bind(ticketController));

export default ticketRouter;