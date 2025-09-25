import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email("Insira um email válido"),
  senha: z
    .string()
    .min(6, "A senha deve ter no mínimo 8 caracteres")
    .max(20, "a senha deve ter no máximo 20 caracteres"),
});
