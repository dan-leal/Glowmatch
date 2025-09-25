import { z } from "zod";

export const CadastroSchema = z.object({
  nome: z
    .string()
    .min(2, "O nome deve ter no mínimo 2 caracteres")
    .max(50, "O nome deve ter no máximo 50 caracteres"),
  nome_usuario: z.string().max(15, "O nome deve ter no máximo 15 caracteres"),
  email: z.string().email("Insira um email válido"),
  senha: z
    .string()
    .min(6, "A senha deve ter no mínimo 8 caracteres")
    .max(20, "A senha deve ter no máximo 20 caracteres"),
});
