"use client";

import { useMutation } from "@tanstack/react-query";
import { addProduto } from "../services/produtos";
import { NovoProduto } from "@/types";



export function useAdicionarProduto() {
  return useMutation<NovoProduto, Error, NovoProduto>({
    mutationFn: (produto) => {
      return addProduto(produto);
    },
  });
}
