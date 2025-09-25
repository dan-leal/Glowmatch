import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { BuscaCepResposta } from './interface/busca-cep.interface';

@Injectable()
export class CepService {
  constructor(private readonly httpService: HttpService) {}

  async buscaCep(cep: string) {
    const { data } = await firstValueFrom(
      this.httpService.get<BuscaCepResposta>(`/${cep}/json`),
    );

    return data;
  }
}
