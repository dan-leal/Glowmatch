export interface QueryRelatorioEstoque {
  vendedorId: string;
  nome?: string;
  ordem?: "desc" | "asc";
  estoqueMenorQue?: number;
  estoqueMaiorQue?: number;
  estoque?: number;
}

export interface QueryRelatorioVendas {
  vendedorId: string;
  ordem?: "desc" | "asc";
}

export interface VendasPorMesResposta {
  meses: string[];
  quantidades: number[];
}

export interface ProdutosMaisVendidos {
  id_produto: string;
  nome: string;
  total_vendido: number;
}

interface ProdutoFotoRelatorioVendas {
  url: string;
  titulo: string;
}

interface ProdutoRelatorioVendas {
  id_produto: string;
  nome: string;
  preco: string;
  categoria: string;
  fotos: ProdutoFotoRelatorioVendas[];
}

interface ItemPedidoRelatorioVendas {
  quantidade: number;
  preco_unitario: string;
  produto: ProdutoRelatorioVendas;
}

interface PedidoRelatorioVendas {
  id_pedido: string;
  status: string;
  compradorId: string;
  valor_total: string;
  criado_em: string;
  atualizado_em: string;
  itemPedido: ItemPedidoRelatorioVendas[];
}

export interface RelatorioVendasResposta {
  valor_total_vendas: number;
  quantidade_vendas: number;
  quantidade_clientes: number;
  vendas: PedidoRelatorioVendas[];
}
