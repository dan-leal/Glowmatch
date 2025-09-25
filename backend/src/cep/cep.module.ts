import { Module } from '@nestjs/common';
import { CepService } from './cep.service';
import { CepController } from './cep.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule.register({ baseURL: process.env.BUSCA_CEP_API })],
  providers: [CepService],
  controllers: [CepController],
})
export class CepModule {}
