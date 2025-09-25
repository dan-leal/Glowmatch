"use client";

import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { cadastroUsuario } from "../services/autenticacao";
import { CriaUsuarioDto } from "../types/usuario";

export function useCadastroUsuario() {
  const router = useRouter();

  const { mutate } = useMutation({
    mutationFn: (usuario: CriaUsuarioDto) => cadastroUsuario(usuario),
    onSuccess: () => {
      router.push("/login");
      toast.success("Cadastro realizado!");
    },
    onError: (error: AxiosError) => {
      toast.error(
        error.status === 409
          ? "Email já cadastrado"
          : "Ocorreu um erro, tente novamente",
      );
    },
  });

  return { mutate };
}
