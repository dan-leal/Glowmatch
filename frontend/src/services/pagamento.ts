import { FaturaPixResposta } from "../types/pagamento";
import { api } from "./api";

export async function criaFaturaPix(
  valor: number,
  pedidoId: string,
): Promise<FaturaPixResposta> {
  return (
    await api.post("/canvi/pix", { valor, pedidoId }, { withCredentials: true })
  ).data;
}

export async function simulaPagamentoPix(faturaPixId: string) {
  return (
    await api.post(
      "/canvi/pix/simula",
      { id_invoice_pix: faturaPixId },
      { withCredentials: true },
    )
  ).data;
}

export async function atualizaSimulacaoPagamentoPix(faturaPixId: string) {
  return (
    await api.post(
      "/canvi/pix/consulta",
      { id_invoice_pix: faturaPixId },
      { withCredentials: true },
    )
  ).data;
}
