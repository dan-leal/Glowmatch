import { IsOptional, IsString, ValidateNested } from 'class-validator';
import { Identificacao } from './criar-fatura-dto';
import { Type } from 'class-transformer';

class Titular {
  @IsString()
  nome: string;

  @ValidateNested()
  @Type(() => Identificacao)
  identificacao: Identificacao;
}

export class CriarTokenCartaoDto {
  @IsString()
  numero: string;

  @IsString()
  anoExpiracao: string;

  @IsString()
  mesExpiracao: string;

  @IsString()
  codigo: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => Titular)
  titular: Titular;
}
