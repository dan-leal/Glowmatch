"use client";

import { produtosMaisVendidos } from "@/services/vendedor";
import { useQuery } from "@tanstack/react-query";

export function useProdutosMaisVendidos(vendedorId: string) {
  const { data, ...resto } = useQuery({
    queryKey: ["produtos_mais_vendidos", vendedorId],
    queryFn: () => produtosMaisVendidos(vendedorId),
  });

  return { data: data ?? [], ...resto };
}
