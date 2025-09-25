"use client";
import { relatorioVendas } from "@/services/vendedor";
import { QueryRelatorioVendas } from "@/types/vendedor";
import { useQuery } from "@tanstack/react-query";

export function useRelatorioVendas(query: QueryRelatorioVendas) {
  const {
    data,
    isPending,
    isError,
  } = useQuery({
    queryFn: () => relatorioVendas(query),
    queryKey: ["relatorio_vendas", query],
  });

  return {
    relatorioVendas: data,
    isPending,
    isError,
  };
}
