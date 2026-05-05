import { z } from "zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const loginSchema = z.object({
  body: z.object({
    email: z.string({ error: "El correo electrónico es obligatorio" }).email("El correo electrónico no es válido"),
    password: z.string({ error: "La contraseña es obligatoria" }).regex(passwordRegex, "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial"),
  }),
});

export const registerSchema = z.object({
  body: z.object({
    name: z.string({ error: "El nombre es obligatorio" }),
    email: z.string({ error: "El correo electrónico es obligatorio" }).email("El correo electrónico no es válido"),
    password: z.string({ error: "La contraseña es obligatoria" }).regex(passwordRegex, "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial"),
  }),
});
