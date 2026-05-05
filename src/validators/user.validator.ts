import { z } from "zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const createUserSchema = z.object({
  body: z.object({
    name: z.string({
      error: "El nombre es obligatorio",
    }).trim().min(1, { message: "El nombre no puede estar vacío" }),
    email: z.string({
      error: "El correo electrónico es obligatorio",
    }).trim().min(1, { message: "El correo electrónico no puede estar vacío" }).email("El correo electrónico no es válido"),
    password: z.string({
      error: "La contraseña es obligatoria",
    }).trim().min(1, { message: "La contraseña no puede estar vacía" }).regex(passwordRegex, "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial"),
    profile_id: z.string({
      error: "El profile_id es obligatorio",
    }).trim().min(1, { message: "El profile_id no puede estar vacío" }).uuid("El profile_id debe ser un UUID válido"),
  }),
});

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
  body: z.object({
    name: z.string({
      error: "El nombre debe ser un texto",
    }).trim().min(1, { message: "El nombre no puede estar vacío" }).optional(),
    email: z.string({
      error: "El correo electrónico debe ser un texto",
    }).trim().min(1, { message: "El correo electrónico no puede estar vacío" }).email("El correo electrónico no es válido").optional(),
    password: z.string({
      error: "La contraseña debe ser un texto",
    }).trim().min(1, { message: "La contraseña no puede estar vacía" }).regex(passwordRegex, "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial").optional(),
    profile_id: z.string({
      error: "El profile_id debe ser un texto",
    }).trim().min(1, { message: "El profile_id no puede estar vacío" }).uuid("El profile_id debe ser un UUID válido").optional(),
  }),
});

export const deleteUserSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});

export const findByIdUserSchema = z.object({
  params: z.object({
    id: z.string({
      error: "El ID es obligatorio",
    }).uuid("El ID debe ser un UUID válido"),
  }),
});
