import { z } from "zod";

export enum TicketPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH"
}

export const createTicketSchema = z.object({
  body: z.object({
    title: z.string({ error: "El título es obligatorio y debe ser texto" }),
    description: z.string({ error: "La descripción es obligatoria y debe ser texto" }),
    priority: z.enum([TicketPriority.LOW, TicketPriority.MEDIUM, TicketPriority.HIGH], { error: "La prioridad es obligatoria y debe ser LOW, MEDIUM o HIGH" }),
    user_id: z.string({ error: "El ID del usuario es obligatorio y debe ser texto" }).uuid("El ID del usuario debe ser un UUID válido")
  })
});

export enum TicketStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  REJECTED = "REJECTED"
}

export const updateTicketSchema = z.object({
  params: z.object({
    id: z.string({ error: "El ID es obligatorio" }).uuid("El ID debe ser un UUID válido")
  }),
  body: z.object({
    status: z.enum([TicketStatus.OPEN, TicketStatus.IN_PROGRESS, TicketStatus.RESOLVED, TicketStatus.REJECTED], { error: "El estado proporcionado no es válido, solo se permiten OPEN, IN_PROGRESS, RESOLVED, REJECTED" })
  })
});
