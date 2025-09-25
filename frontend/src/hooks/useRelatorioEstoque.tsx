import { relatorioEstoque } from "@/services/vendedor";
import { QueryRelatorioEstoque } from "@/types/vendedor";
import { useQuery } from "@tanstack/react-query";

export function useRelatorioEstoque(query: QueryRelatorioEstoque) {
  const {
    data: produtos,
    isPending,
    isError,
    refetch
  } = useQuery({
    queryFn: () => relatorioEstoque(query),
    queryKey: ["relatorio_estoque", query],
  });

  return {
    produtos: produtos ?? [],
    isPending,
    isError,
    refetch
  };
}
