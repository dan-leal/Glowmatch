"use client";
import { useCarrinhoProvider } from "@/contexts/carrinho";
import { confirmarPagamento } from "@/services/compra";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export function useConfirmaPagamento() {
  const router = useRouter();
  const { limparCarrinho } = useCarrinhoProvider();

  const { mutate, isPending, isError } = useMutation({
    mutationFn: confirmarPagamento,
    onSuccess: (data) => {
      router.push(`/pagamento/${data.id_pedido}`);
      limparCarrinho();
    },
    onError: () => toast.error("Ocorreu um erro com o pagamento"),
  });

  return { mutate, isPending, isError };
}
