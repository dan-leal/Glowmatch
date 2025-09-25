"use client";
import { useQuery } from "@tanstack/react-query";
import { listarPedidos } from "../services/pedido";
import { PedidoQuery } from "../types/pedido";

export function useListaPedidos(pedidoQuery: PedidoQuery = {}) {
  const {
    data: pedidos,
    isLoading,
    isError,
  } = useQuery({
    queryFn: () => listarPedidos(pedidoQuery),
    queryKey: ["listagem_pedidos"],
  });

  return { pedidos, isLoading, isError };
}
