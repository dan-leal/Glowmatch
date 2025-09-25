"use client";

import { TipoUsuario } from "@/types/usuario";
import { useRouter } from "next/navigation"; // Caso use Next.js para redirecionamento
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface AutenticacaoProviderProps {
  children: ReactNode;
}

export interface Sessao {
  uid: string;
  nome_usuario: string;
  token: string;
  tipo_usuario: TipoUsuario;
}

interface AutenticacaoContextProps {
  sessao: Sessao | null;
  setSessao: (sessao: Sessao | null) => void;
  logout: () => void;
}

export const AutenticacaoContext = createContext<AutenticacaoContextProps>({
  sessao: null,
  setSessao: () => {},
  logout: () => {},
});

export const useAutenticacaoProvider = () => {
  return useContext(AutenticacaoContext);
};

const AutenticacaoProvider = ({ children }: AutenticacaoProviderProps) => {
  const [sessao, setSessao] = useState<Sessao | null>(null);
  const router = useRouter(); // Para redirecionamento no logout

  // Carregar a sessão ao iniciar
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedSessao = localStorage.getItem("sessao");
      if (storedSessao) {
        setSessao(JSON.parse(storedSessao));
      }
    }
  }, []);

  // Salvar sessão no localStorage sempre que mudar
  // useEffect(() => {
  //   if (sessao) {
  //     localStorage.setItem("sessao", JSON.stringify(sessao));
  //   }
  // }, [sessao]);

  const logout = () => {
    setSessao(null);
    localStorage.removeItem("sessao");
    router.push("/login"); // Redireciona para login após logout
  };

  return (
    <AutenticacaoContext.Provider value={{ sessao, setSessao, logout }}>
      {children}
    </AutenticacaoContext.Provider>
  );
};

export default AutenticacaoProvider;
