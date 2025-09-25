import { ItemPedido } from "./pedido";

export enum MetodoPagamento {
  PIX = "pix",
  BOLETO = "bolbradesco",
  MASTER = "master",
  VISA = "visa",
}

export interface Endereco {
  CEP: string;
  rua: string;
  bairro: string;
  numero_casa: string;
  cidade: string;
  estado: string;
}

export interface Identificacao {
  tipo: "CPF" | "CNPJ";
  numero: string;
}

export interface Pagador {
  nome: string;
  sobrenome: string;
  email: string;
  identificacao: Identificacao;
  endereco: Endereco;
}

export interface Cartao {
  numero: string;
  anoExpiracao: string;
  mesExpiracao: string;
  codigo: string;
}

export interface CompraCheckout {
  compradorId: string;
  valor_total: number;
  metodoPagamento: MetodoPagamento;
  parcelas: number;
  itensPedido: ItemPedido[];
  pagador: Pagador;
  cartao?: Cartao;
}

export interface Fatura {
  id: string;
  identificador_externo: string;
  criado_em: string;
  tipo_metodo_id: string;
  qrcode?: string;
  qrcode_64?: string;
  ticket_url?: string;
  barcode?: string;
  linha_digitavel?: string;
  boleto_url?: string;
}

export interface CompraCheckoutResposta {
  id_pedido: string;
  id_pagamento: string;
  fatura: Fatura;
}

export interface ConfirmacaoCompraResposta {
  id_pedido: string;
  id_pagameto: string;
}
