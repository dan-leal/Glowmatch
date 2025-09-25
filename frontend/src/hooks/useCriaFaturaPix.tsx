import { useMutation } from "@tanstack/react-query";
import { criaFaturaPix } from "../services/pagamento";

export function useCriaFaturaPix() {
  const {
    data: fatura,
    mutate,
    isPending,
  } = useMutation({
    mutationFn: ({ valor, pedidoId }: { valor: number; pedidoId: string }) =>
      criaFaturaPix(valor, pedidoId),
  });

  return { mutate, fatura, isPending };
}
