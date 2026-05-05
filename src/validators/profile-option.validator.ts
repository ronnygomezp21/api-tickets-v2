import { z } from "zod";

export const createProfileOptionSchema = z.object({
  body: z.object({
    profileOptions: z.array(
      z.object({
        profile_id: z.string({
          error: "El profile_id es obligatorio",
        }).trim().min(1, { message: "El profile_id no puede estar vacío" }).uuid("El profile_id debe ser un UUID válido"),
        option_id: z.string({
          error: "El option_id es obligatorio",
        }).trim().min(1, { message: "El option_id no puede estar vacío" }).uuid("El option_id debe ser un UUID válido"),
      })
    ).min(1, { message: "Debe proporcionar al menos un registro en profileOptions" }),
  }),
})

export const updateProfileOptionSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
  body: z.object({
    profile_id: z.string({
      error: "El profile_id debe ser un texto",
    }).trim().min(1, { message: "El profile_id no puede estar vacío" }).uuid("El profile_id debe ser un UUID válido").optional(),
    option_id: z.string({
      error: "El option_id debe ser un texto",
    }).trim().min(1, { message: "El option_id no puede estar vacío" }).uuid("El option_id debe ser un UUID válido").optional(),
  }),
});

export const deleteProfileOptionSchema = z.object({
   body: z.object({
    options: z.array(
      z.string()
    ).min(1, { message: "Debe proporcionar al menos un registro" }),
  }),
});

export const findByIdProfileOptionSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});
