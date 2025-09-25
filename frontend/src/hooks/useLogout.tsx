"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAutenticacaoProvider } from "../contexts/autenticacao";

export function useLogout() {
  const { setSessao } = useAutenticacaoProvider();
  const router = useRouter();

  const logout = () => {
    setSessao(null);
    localStorage.removeItem("sessao");
    router.push("/produtos");
    toast.success("Volte sempre!");
  };

  return { logout };
}
