import { z } from "zod";

export const CompraSchema = z.object({
  email: z.string().email("Insira um e-mail válido"),
  nome: z.string().min(2, "O nome deve ter no mínimo 2 caracteres"),
  sobrenome: z.string().min(2, "O sobrenome deve ter no mínimo 2 caracteres"),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/, "CPF inválido"),
  telefone: z
    .string()
    .regex(/^(\(?\d{2}\)?\s?)?(\d{4,5})-?(\d{4})$/, "Telefone inválido"),

  cep: z.string().min(1, "Campo obrigátorio"),
  rua: z.string().min(1, "Campo obrigátorio"),
  bairro: z.string().min(1, "Campo obrigátorio"),
  numeroCasa: z.string().min(1, "Campo obrigátorio"),
  cidade: z.string().min(1, "Campo obrigátorio"),
  estado: z.string().min(1, "Campo obrigátorio"),

  numeroCartao: z.string().min(16, "Campo obrigátorio").optional(),
  parcelas: z.string().optional(),
  mes: z.string().optional(),
  ano: z.string().optional(),
  codigo: z.string().length(3, "Insira um código válido").optional(),
});

export type CompraTipo = z.infer<typeof CompraSchema>;
