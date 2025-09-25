"use client";

import { useQuery } from "@tanstack/react-query";
import { listaProdutos } from "../services/produtos";

export function useListaProdutos() {
  const {
    data: produtos = [], // ⬅ Aqui garantimos que `produtos` sempre tenha um array vazio como fallback
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["listaProdutos"],
    queryFn: listaProdutos,
  });

  return { produtos, isLoading, isError };
}
