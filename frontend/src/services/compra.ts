import {
  CompraCheckout,
  CompraCheckoutResposta,
  ConfirmacaoCompraResposta,
} from "@/types/compra";
import { api } from "./api";

export async function finalizarCompra(
  compraCheckoutDto: CompraCheckout,
): Promise<CompraCheckoutResposta> {
  return (
    await api.post("/compra/checkout", compraCheckoutDto, {
      withCredentials: true,
    })
  ).data;
}

export async function confirmarPagamento(
  id_pagamento: string,
): Promise<ConfirmacaoCompraResposta> {
  return (
    await api.post(
      `/compra/${id_pagamento}/confirmar`,
      {},
      {
        withCredentials: true,
      },
    )
  ).data;
}
