// Interface para os Produtos
export interface Produto {
  id_produto: string;
  categoria: string;
  subcategoria: string;
  nome: string;
  preco: number;
  preco_desconto: number;
  descricao: string;
  estoque: number;
  opcoes: number;
  fotos: { titulo: string; url: string }[];
  vendido: string;
  usuario_id: string;
}



export type ItemCarrinho = Produto & { quantidade: number };

export type ProdutoCompleto = ItemCarrinho & {
  vendedorId: string;
  criado_em: string;
  atualizado_em: string;
  quantidade?: number; 
  ativo: boolean;
  mst?: number;
  subtom?: string;
  masculino?: boolean;
  barba?: boolean;
  rgb?: string; // Se estiver implementado no futuro
  tipos_pele?: string[]; //  Se vier populado com array de strings


};

export interface ProdutoFormData {
  nome: string;
  descricao: string;
  preco: number;
  preco_desconto?: number;
  estoque: number;
  categoria: string;
  subcategoria: string;
  mst?: number;
  subtom?: string;
  fotos: File[];
  rgb?: string;
}
export type NovoProduto = { vendedorId: string; } & ProdutoFormData;

export type AtualizarProduto = Omit<ProdutoCompleto, "fotos"> & {
  fotos: File[];
};


export interface Avaliacao {
  id_avaliacao: string;
  nota: number;
  comentario?: string;
  produtoId: string;
  usuarioId: string;
  nome_usuario: string; 
  criado_em: Date
}
