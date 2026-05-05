import { z } from "zod";

export const createProfileSchema = z.object({
  body: z.object({
    name: z.string({
      error: "El nombre es obligatorio",
    }).trim().min(1, { message: "El nombre no puede estar vacío" }),
    description: z.string({
      error: "La descripción es obligatoria",
    }).trim().min(1, { message: "La descripción no puede estar vacía" }),
  }),
});

export const updateProfileSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
  body: z.object({
    name: z.string({
      error: "El nombre debe ser un texto",
    }).trim().min(1, { message: "El nombre no puede estar vacío" }).optional(),
    description: z.string({
      error: "La descripción debe ser un texto",
    }).trim().min(1, { message: "La descripción no puede estar vacía" }).optional(),
  }),
});

export const deleteProfileSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});

export const findByIdProfileSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});
