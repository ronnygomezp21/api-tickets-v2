import { z } from "zod";

export const createOptionSchema = z.object({
  body: z.object({
    name: z.string({
      error: "El nombre es obligatorio",
    }).trim().min(1, { message: "El nombre no puede estar vacío" }),
    path: z.string({
      error: "El path es obligatorio",
    }).trim().min(1, { message: "El path no puede estar vacío" }),
    icon: z.string({
      error: "El icono es obligatorio",
    }).trim().min(1, { message: "El icono no puede estar vacío" }),
    module_id: z.string({
      error: "El module_id es obligatorio",
    }).trim().min(1, { message: "El module_id no puede estar vacío" }).uuid("El module_id debe ser un UUID válido"),
  }),
});

export const updateOptionSchema = z.object({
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
    path: z.string({
      error: "El path debe ser un texto",
    }).trim().min(1, { message: "El path no puede estar vacío" }).optional(),
    icon: z.string({
      error: "El icono debe ser un texto",
    }).trim().min(1, { message: "El icono no puede estar vacío" }).optional(),
    module_id: z.string({
      error: "El module_id debe ser un texto",
    }).trim().min(1, { message: "El module_id no puede estar vacío" }).uuid("El module_id debe ser un UUID válido").optional(),
  }),
});

export const deleteOptionSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});

export const findByIdOptionSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});
