import { Produto } from ".";
import { Pagamento } from "./pagamento";

export interface ItemPedido {
  preco_unitario: number;
  quantidade: number;
  produtoId: string;
  produto?: Produto;
}

export enum StatusPedido {
  PENDENTE = "PENDENTE",
  CONCLUIDO = "CONCLUIDO",
  CANCELADO = "CANCELADO",
}
export interface Pedido {
  id_pedido: string;
  status: StatusPedido;
  compradorId: string;
  vendedorId: string;
  valor_total: string;
  criado_em: string;
  atualizado_em: string;

  itemPedido: ItemPedido[];
  pagamento: Pagamento;
}

export interface PedidoQuery {
  compradorId?: string;
  ordem?: "asc" | "desc";
  compraFinalizada?: boolean;
}
