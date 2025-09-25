import { Module } from '@nestjs/common';
import { PagamentoService } from './pagamento.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PagamentoController } from './pagamento.controller';

@Module({
  imports: [PrismaModule],
  providers: [PagamentoService],
  controllers: [PagamentoController],
  exports: [PagamentoService],
})
export class PagamentoModule {}
