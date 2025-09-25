export interface Pagamento {
  metodo: string;
  criado_em: string;
}
export interface FaturaPixResposta {
  id_invoice_pix: number;
  valor: string;
  vencimento: string; // Data no formato ISO 8601
  id_cobrador: string;
  nome_cobrador: string;
  brcode: string;
  status: string;
  criacao: string; // Data no formato ISO 8601
  qrcode: string;
  pedidoId?: string;
}
