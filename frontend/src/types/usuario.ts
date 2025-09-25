import { JwtPayload } from "jwt-decode";

export enum TipoUsuario {
  ADMIN = "ADMIN",
  COMPRADOR = "COMPRADOR",
  VENDEDOR = "VENDEDOR",
}

export interface Usuario {
  id_usuario: string;
  nome: string;
  nome_usuario: string;
  email: string;
  senha: string;
  tipo_usuario: TipoUsuario;
  criado_em: Date;
  atualizado_em: Date;
}

export interface CustomJwtPayload extends JwtPayload {
  sub?: string;
  tipo_usuario?: string;
}

export type CriaUsuarioDto = Pick<
  Usuario,
  "nome" | "nome_usuario" | "email" | "senha" | "tipo_usuario"
>;

export type LoginUsuario = Pick<Usuario, "email" | "senha">;
