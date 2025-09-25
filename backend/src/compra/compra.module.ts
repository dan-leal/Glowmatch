import { Module } from '@nestjs/common';
import { CompraController } from './compra.controller';
import { CompraService } from './compra.service';
import { PedidoModule } from 'src/pedido/pedido.module';
import { PagamentoModule } from 'src/pagamento/pagamento.module';
import { MercadoPagoModule } from 'src/mercado-pago/mercado-pago.module';

@Module({
  imports: [PedidoModule, PagamentoModule, MercadoPagoModule],
  controllers: [CompraController],
  providers: [CompraService],
})
export class CompraModule {}
