export interface CriarFaturaResposta {
  id: number;
  date_created: string;
  date_approved: string;
  payment_method_id: string;
  payment_type_id: string;
  status: string;
  status_detail: string;
  transaction_amount: string;
  installments: string;
  external_reference: string;

  point_of_interaction?: {
    transaction_data: {
      qr_code_base64: string;
      qr_code: string;
      ticket_url: string;
    };
  };

  barcode?: {
    content: string;
  };
  transaction_details?: {
    digitable_line: string;
    external_resource_url: string;
  };
}
