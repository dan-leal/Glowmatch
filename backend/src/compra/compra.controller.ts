import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { MercadoPagoService } from 'src/mercado-pago/mercado-pago.service';
import { PagamentoService } from 'src/pagamento/pagamento.service';
import { PedidoService } from 'src/pedido/pedido.service';
import { CheckoutDto, MAPPER } from './dto/checkout.dto';
import { MetodoPagamento, StatusPagamento, StatusPedido } from '@prisma/client';
import { faturaRespostaPasser } from './utils/compra.utils';

@Controller('compra')
export class CompraController {
  constructor(
    private readonly pedidoService: PedidoService,
    private readonly pagamentoService: PagamentoService,
    private readonly mercadoPagoService: MercadoPagoService,
  ) {}

  @Post('/checkout')
  async checkout(@Body() checkoutDto: CheckoutDto) {
    const metodoPagamento = MAPPER[checkoutDto.metodoPagamento];
    let token: string | undefined = undefined;

    if (checkoutDto.cartao) {
      const resposta = await this.mercadoPagoService.criarTokenCartao({
        ...checkoutDto.cartao,
        titular: {
          nome: checkoutDto.pagador.nome,
          identificacao: checkoutDto.pagador.identificacao,
        },
      });

      token = resposta.token;
    }

    const novoPedido = await this.pedidoService.criar({
      compradorId: checkoutDto.compradorId,
      status: StatusPedido.PENDENTE,
      valor_total: checkoutDto.valor_total,
      itensPedido: checkoutDto.itensPedido,
    });

    const novoPagamento = await this.pagamentoService.criar({
      pedido_id: novoPedido.id_pedido,
      status: StatusPagamento.PENDENTE,
      valor: checkoutDto.valor_total,
      metodo: metodoPagamento,
    });

    const novaFatura = await this.mercadoPagoService.criarFatura({
      identificadorExterno: novoPagamento.id_pagamento,
      token: token,
      valor: checkoutDto.valor_total,
      metodoPagamento: checkoutDto.metodoPagamento,
      parcelas: checkoutDto.parcelas,
      pagador: checkoutDto.pagador,
    });

    return {
      id_pedido: novoPedido.id_pedido,
      identificadorExterno: novoPagamento.id_pagamento,
      fatura: faturaRespostaPasser(novaFatura),
    };
  }

  @Post('/:id/confirmar')
  async confirma(@Param('id') id_pagamento: string) {
    const pagamento = await this.pagamentoService.buscarPorId(id_pagamento);

    if (!pagamento)
      throw new HttpException('pagamento não existe', HttpStatus.BAD_REQUEST);

    if (pagamento.metodo != MetodoPagamento.BOLETO) {
      const pagamento = await this.pagamentoService.atualizar(id_pagamento, {
        status: StatusPagamento.APROVADO,
      });

      if (!pagamento.pedido_id) {
        throw new Error('Pedido ID is null');
      }

      await this.pedidoService.atualizar(pagamento.pedido_id, {
        status: StatusPedido.CONCLUIDO,
      });
    }

    await this.pedidoService.atualizarEstoqueAposPedido(pagamento.pedido_id);

    return {
      id_pagamento: pagamento?.id_pagamento,
      id_pedido: pagamento?.pedido_id,
    };
  }
}
