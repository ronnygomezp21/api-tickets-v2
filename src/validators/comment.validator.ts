import { z } from "zod";

export const createCommentSchema = z.object({
  body: z.object({
    content: z.string({
      error: "El contenido es obligatorio",
    }).trim().min(1, { message: "El contenido no puede estar vacío" }),
    ticket_id: z.string({
      error: "El ticket_id es obligatorio",
    }).trim().min(1, { message: "El ticket_id no puede estar vacío" }).uuid("El ticket_id debe ser un UUID válido"),
  }),
});

export const getCommentsByTicketIdSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});
