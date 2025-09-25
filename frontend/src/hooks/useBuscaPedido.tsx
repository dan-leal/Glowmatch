"use client";
import { useQuery } from "@tanstack/react-query";
import { buscaPedido } from "../services/pedido";

export function useBuscaPedido(id_pedido: string) {
  const {
    data: pedido,
    isPending,
    isError,
  } = useQuery({
    queryFn: () => buscaPedido(id_pedido),
    queryKey: ["busca_pedido", id_pedido],
  });

  return {
    pedido,
    isPending,
    isError,
  };
}
