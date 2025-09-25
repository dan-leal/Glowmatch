"use client";

import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAutenticacaoProvider } from "../contexts/autenticacao";
import { login } from "../services/autenticacao";
import { CustomJwtPayload, LoginUsuario, TipoUsuario } from "../types/usuario";

export function useLoginUsuario() {
  const router = useRouter();
  const { setSessao } = useAutenticacaoProvider();

  const { mutate } = useMutation({
    mutationFn: (usuario: LoginUsuario) => login(usuario),
    onSuccess: (data) => {
      if (data?.access_token) {
        const decodedToken = jwtDecode<CustomJwtPayload>(data.access_token);
        const uid = decodedToken.sub ?? "";
        const tipo_usuario =
          decodedToken.tipo_usuario || data.user.tipo_usuario;

        const sessao = {
          uid,
          nome_usuario: data.user.nome_usuario,
          tipo_usuario,
          token: data.access_token,
        };

        setSessao(sessao);
        localStorage.setItem("sessao", JSON.stringify(sessao));

        toast.success("Login realizado!");

        switch (tipo_usuario) {
          case TipoUsuario.VENDEDOR:
            router.push("/central-vendedor");
            break;
          case TipoUsuario.ADMIN:
            toast.info("Área administrativa em desenvolvimento");
            break;
          case TipoUsuario.COMPRADOR:
          default:
            router.push("/produtos");
            break;
        }
      }
    },
    onError: (error: AxiosError) => {
      toast.error(
        error.status === 404
          ? "Email ou senha incorretos"
          : "Ocorreu um erro, tente novamente",
      );
    },
  });

  return { mutate };
}
