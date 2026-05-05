import { z } from "zod";

export const createModuleSchema = z.object({
  body: z.object({
    name: z.string({
      error: "El nombre es obligatorio",
    }),
    description: z.string({
      error: "La descripción es obligatoria",
    }),
  }),
});

export const updateModuleSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
  body: z.object({
    name: z.string({
      error: "El nombre debe ser un texto",
    }).optional(),
    description: z.string({
      error: "La descripción debe ser un texto",
    }).optional(),
    active: z.boolean({
      error: "El estado activo debe ser un valor booleano",
    }).optional(),
  }),
});

export const deleteModuleSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});
