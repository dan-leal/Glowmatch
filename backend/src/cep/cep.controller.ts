import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
} from '@nestjs/common';
import { CepService } from './cep.service';

@Controller('cep')
export class CepController {
  constructor(private readonly cepService: CepService) {}

  @Get(':cep')
  async buscaCep(@Param('cep') cep: string) {
    const resposta = await this.cepService.buscaCep(cep);

    if (resposta.erro)
      throw new HttpException('CEP não existe', HttpStatus.BAD_REQUEST);

    return resposta;
  }
}
