import { MetodoPagamento } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  MercadoPagoMetodos,
  Pagador,
} from 'src/mercado-pago/dto/criar-fatura-dto';
import { CriarTokenCartaoDto } from 'src/mercado-pago/dto/criar-token-cartao.dto';
import { CriarItemPedidoDto } from 'src/pedido/dto/create-pedido.dto';

export const MAPPER = {
  pix: MetodoPagamento.PIX,
  bolbradesco: MetodoPagamento.BOLETO,
  master: MetodoPagamento.CARTAO_CREDITO,
  visa: MetodoPagamento.CARTAO_CREDITO,
};

export class CheckoutDto {
  @IsUUID()
  compradorId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CriarItemPedidoDto)
  itensPedido: CriarItemPedidoDto[];

  @IsNumber()
  valor_total: number;

  @IsEnum(MercadoPagoMetodos)
  metodoPagamento: MercadoPagoMetodos;

  @IsInt()
  @Min(1)
  @Max(12)
  parcelas: number;

  @ValidateNested()
  @Type(() => Pagador)
  pagador: Pagador;

  @IsOptional()
  @ValidateNested()
  @Type(() => CriarTokenCartaoDto)
  cartao: CriarTokenCartaoDto;
}
