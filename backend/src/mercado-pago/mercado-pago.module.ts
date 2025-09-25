import { Module } from '@nestjs/common';
import { MercadoPagoService } from './mercado-pago.service';
import { MercadoPagoController } from './mercado-pago.controller';
import { HttpModule } from '@nestjs/axios';
import { PagamentoService } from 'src/pagamento/pagamento.service';

@Module({
  imports: [
    HttpModule.register({
      baseURL: process.env.MERCADO_PAGO_API_URL,
    }),
  ],
  providers: [MercadoPagoService, PagamentoService],
  controllers: [MercadoPagoController],
  exports: [MercadoPagoService],
})
export class MercadoPagoModule {}
