import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';

export enum MercadoPagoMetodos {
  PIX = 'pix',
  BOLETO = 'bolbradesco',
  MASTER = 'master',
  VISA = 'visa',
}

export class Endereco {
  @IsString()
  CEP: string;

  @IsString()
  rua: string;

  @IsString()
  bairro: string;

  @IsString()
  numero_casa: string;

  @IsString()
  cidade: string;

  @IsString()
  estado: string;
}

export class Identificacao {
  @IsEnum(['CPF', 'CNPJ'])
  tipo: 'CPF' | 'CNPJ';

  @IsString()
  numero: string;
}

export class Pagador {
  @IsString()
  nome: string;

  @IsString()
  sobrenome: string;

  @IsEmail()
  email: string;

  @ValidateNested()
  @Type(() => Identificacao)
  identificacao: Identificacao;

  @ValidateNested()
  @Type(() => Endereco)
  endereco: Endereco;
}

export class CriarFaturaDto {
  @IsOptional()
  @IsUUID()
  identificadorExterno?: string;

  @IsOptional()
  @IsString()
  token?: string;

  @IsNumber()
  valor: number;

  @IsEnum(MercadoPagoMetodos)
  metodoPagamento: MercadoPagoMetodos;

  @IsNumber()
  parcelas: number;

  @ValidateNested()
  @Type(() => Pagador)
  pagador: Pagador;
}
