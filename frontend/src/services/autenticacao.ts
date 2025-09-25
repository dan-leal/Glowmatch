import { CriaUsuarioDto, LoginUsuario, Usuario } from "../types/usuario";
import { api } from "./api";

export async function cadastroUsuario(
  usuario: CriaUsuarioDto,
): Promise<Usuario> {
  return (await api.post("usuarios", usuario, { withCredentials: true })).data;
}

export async function login(usuario: LoginUsuario) {
  return (await api.post("/auth/login", usuario, { withCredentials: true }))
    .data;
}

export async function logout() {
  return (await api.post("auth/logout", {}, { withCredentials: true })).data;
}

export async function buscaStatusSessao() {
  return (await api.get("auth/status", { withCredentials: true })).data;
}
