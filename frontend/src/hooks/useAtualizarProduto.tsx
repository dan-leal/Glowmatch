"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ProdutoCompleto } from "@/types";
import { atualizarProdutoApi } from "@/services/produtos";

export function useAtualizarProduto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (produto: Partial<ProdutoCompleto> & { id_produto: string }) => {
      console.log("Dados enviados para atualização do produto:", produto);
      return await atualizarProdutoApi(produto);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listaProdutoByIdVendedor"] });
    },

    onError: (error) => {
      console.error("Erro ao atualizar produto:", error);
    },
  });
}
