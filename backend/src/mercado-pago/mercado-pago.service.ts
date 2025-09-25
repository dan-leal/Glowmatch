import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { CriarFaturaDto } from './dto/criar-fatura-dto';
import { CriarFaturaResposta } from './interface/pagamento';
import { v4 as uuid } from 'uuid';
import { CriarTokenCartaoDto } from './dto/criar-token-cartao.dto';
import { CriarTokenCartaoResposta } from './interface/token-cartao';

@Injectable()
export class MercadoPagoService {
  constructor(private readonly httpService: HttpService) {}

  async criarTokenCartao(criarTokenCartaoDto: CriarTokenCartaoDto) {
    const { titular } = criarTokenCartaoDto;
    const { identificacao } = titular;

    const payload = {
      card_number: criarTokenCartaoDto.numero,
      expiration_year: criarTokenCartaoDto.anoExpiracao,
      expiration_month: criarTokenCartaoDto.mesExpiracao,
      security_code: criarTokenCartaoDto.codigo,
      cardholder: {
        name: titular.nome,
        identification: {
          type: identificacao.tipo,
          number: identificacao.numero,
        },
      },
    };

    console.log(
      'Payload enviado para MercadoPago:',
      JSON.stringify(payload, null, 2),
    );

    const { data } = await firstValueFrom(
      this.httpService.post<CriarTokenCartaoResposta>('/card_tokens', payload, {
        headers: {
          Authorization: `Bearer ${process.env.MERCADO_PAGO_API_TOKEN}`,
        },
      }),
    );

    return { token: data.id };
  }

  async criarFatura(criarFaturaDto: CriarFaturaDto) {
    const { pagador } = criarFaturaDto;
    const { identificacao } = pagador;
    const { endereco } = pagador;

    const payload = {
      transaction_amount: criarFaturaDto.valor,
      payment_method_id: criarFaturaDto.metodoPagamento,
      external_reference: criarFaturaDto.identificadorExterno,
      token: criarFaturaDto.token,
      installments: criarFaturaDto.parcelas,

      payer: {
        first_name: pagador.nome,
        last_name: pagador.sobrenome,
        email: pagador.email,

        identification: {
          type: identificacao.tipo,
          number: identificacao.numero,
        },

        address: {
          zip_code: endereco.CEP,
          street_name: endereco.rua,
          street_number: endereco.numero_casa,
          neighborhood: endereco.bairro,
          city: endereco.cidade,
          federal_unit: endereco.estado,
        },
      },
    };

    const { data } = await firstValueFrom(
      this.httpService.post<CriarFaturaResposta>('/payments', payload, {
        headers: {
          Authorization: `Bearer ${process.env.MERCADO_PAGO_API_TOKEN}`,
          'X-Idempotency-Key': uuid(),
        },
      }),
    );

    return data;
  }
}
