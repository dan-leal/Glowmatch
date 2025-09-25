import { ItemCarrinho } from "../types";
import { Pedido, PedidoQuery } from "../types/pedido";
import { api } from "./api";

export async function criapedido(
  itensCarrinho: ItemCarrinho[],
  compradorId: string,
  valor_total: number,
): Promise<Pedido> {
  const itensPedido = itensCarrinho.map((item) => ({
    preco_unitario: Number(item.preco_desconto),
    quantidade: Number(item.quantidade),
    produtoId: item.id_produto,
  }));

  const pedido = {
    compradorId,
    valor_total,
    itensPedido,
  };

  const response = await api.post("/pedidos", pedido);

  return response.data;
}

export async function listarPedidos({
  compradorId,
  ordem,
}: PedidoQuery): Promise<Pedido[]> {
  return (
    await api.get("/pedidos", {
      withCredentials: true,
      params: {
        compradorId,
        ordem,
      },
    })
  ).data;
}

export async function buscaPedido(id_pedido: string): Promise<Pedido> {
  return (await api.get(`/pedidos/${id_pedido}`, { withCredentials: true }))
    .data;
}
