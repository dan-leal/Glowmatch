import { CriarFaturaResposta } from 'src/mercado-pago/interface/pagamento';

export function faturaRespostaPasser(data: CriarFaturaResposta) {
  const resposta = {
    id: data.id,
    identificador_externo: data.external_reference,
    criado_em: data.date_created,
    tipo_metodo_id: data.payment_method_id,
  };

  if (data.payment_method_id === 'pix') {
    return {
      ...resposta,
      qrcode: data.point_of_interaction?.transaction_data.qr_code,
      qrcode_64: data.point_of_interaction?.transaction_data.qr_code_base64,
      ticket_url: data.point_of_interaction?.transaction_data.ticket_url,
    };
  } else if (data.payment_method_id === 'bolbradesco') {
    return {
      ...resposta,
      barcode: data.barcode?.content,
      linha_digitavel: data.transaction_details?.digitable_line,
      boleto_url: data.transaction_details?.external_resource_url,
    };
  }

  return resposta;
}
