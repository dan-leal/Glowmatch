"use client";

import { useQuery } from "@tanstack/react-query";
import { listaProdutoByIdVendedor } from "../services/produtos";
import { ProdutoCompleto } from "../types";

export function useListaProdutoVendedor(id_vendedor: string) {
  const {
    data: produtos = [],
    isLoading,
    isError,
  } = useQuery<ProdutoCompleto[]>({
    queryKey: ["listaProdutoByIdVendedor", id_vendedor],
    queryFn: () => listaProdutoByIdVendedor(id_vendedor),
    enabled: Boolean(id_vendedor), // A query só roda se id_vendedor for verdadeiro, ai corrige o erro...
  });

  return {
    produtos,
    isLoading,
    isError,
  };
}
