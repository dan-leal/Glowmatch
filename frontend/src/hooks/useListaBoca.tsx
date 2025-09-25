"use client";

import { useQuery } from "@tanstack/react-query";
import { listaProdutos } from "../services/produtos";
import { ProdutoCompleto } from "../types";

export function useListaLabios() {
  const {
    data: produtosPorCategoria = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["listaProdutos"],
    queryFn: listaProdutos,
  });

  // Filtra apenas produtos da categoria "LABIOS"
  const produtosLabios: ProdutoCompleto[] = produtosPorCategoria["LABIOS"] || [];

  return { produtosLabios, isLoading, isError };
}
