"use client";
import { vendasPorMes } from "@/services/vendedor";
import { useQuery } from "@tanstack/react-query";

export function useVendasPorMes(vendedorId: string) {
  return useQuery({
    queryKey: ["vendas_por_mes", vendedorId],
    queryFn: () => vendasPorMes(vendedorId),
  });
}
