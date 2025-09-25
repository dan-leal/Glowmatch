import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { ProdutoModule } from './produto/produto.module';
import { PedidoModule } from './pedido/pedido.module';
import { AuthModule } from './auth/auth.module';
import { CarrinhoModule } from './carrinho/carrinho.module';
import { GoogleDriveModule } from './google-drive/google-drive.module';
import { PagamentoModule } from './pagamento/pagamento.module';
import { VendedorModule } from './vendedor/vendedor.module';
import { MercadoPagoModule } from './mercado-pago/mercado-pago.module';
import { CompraModule } from './compra/compra.module';
import { CepModule } from './cep/cep.module';
import { AvaliacaoModule } from './avaliacao/avaliacao.module';

@Module({
  imports: [
    UsuarioModule,
    ProdutoModule,
    PedidoModule,
    AuthModule,
    CarrinhoModule,
    GoogleDriveModule,
    PagamentoModule,
    VendedorModule,
    MercadoPagoModule,
    CepModule,
    CompraModule,
    AvaliacaoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
