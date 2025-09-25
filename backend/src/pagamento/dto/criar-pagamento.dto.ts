import { MetodoPagamento, StatusPagamento } from '@prisma/client';
import { IsEnum, IsNumber, IsUUID } from 'class-validator';

export class CriarPagamentoDto {
  @IsUUID()
  pedido_id: string;

  @IsEnum(StatusPagamento)
  status: StatusPagamento;

  @IsNumber()
  valor: number;

  @IsEnum(MetodoPagamento)
  metodo: MetodoPagamento;
}
