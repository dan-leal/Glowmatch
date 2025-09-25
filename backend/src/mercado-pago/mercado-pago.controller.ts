import { Body, Controller, Post } from '@nestjs/common';
import { MercadoPagoService } from './mercado-pago.service';
import { CriarFaturaDto } from './dto/criar-fatura-dto';
import { CriarTokenCartaoDto } from './dto/criar-token-cartao.dto';

@Controller('mercado-pago')
export class MercadoPagoController {
  constructor(private readonly mercadoPagoService: MercadoPagoService) {}

  @Post('token-cartao')
  async criarTokenCartao(@Body() criarTokenCartaoDto: CriarTokenCartaoDto) {
    return this.mercadoPagoService.criarTokenCartao(criarTokenCartaoDto);
  }

  @Post('fatura')
  async criarFatura(@Body() criarFaturaDto: CriarFaturaDto) {
    return this.mercadoPagoService.criarFatura(criarFaturaDto);
  }
}
