import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsArray,
  ValidateNested,
  IsOptional,
  IsEnum,
  //IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { StatusPedido } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class CriarItemPedidoDto {
  @ApiProperty({ description: 'ID do produto', example: 'uuid do produto' })
  @IsString()
  produtoId: string;

  @ApiProperty({ description: 'Quantidade do produto', example: 2 })
  @IsNumber()
  quantidade: number;

  @ApiProperty({ description: 'Preço unitário do produto', example: 99.9 })
  @IsNumber()
  preco_unitario: Decimal | number;
}

export class CriarPedidoDto {
  @ApiProperty({ description: 'ID do comprador', example: 'uuid do comprador' })
  @IsString()
  compradorId: string;

  // @ApiProperty({ description: 'ID do vendedor', example: 'uuid do vendedor' })
  // @IsOptional()
  // @IsString()
  // vendedorId: string;

  @ApiProperty({ description: 'Valor total do pedido', example: 199.8 })
  @IsNumber()
  valor_total: Decimal | number;

  @IsOptional()
  @IsEnum(StatusPedido)
  status?: StatusPedido;

  @ApiProperty({
    description: 'Itens do pedido',
    type: [CriarItemPedidoDto],
    example: [
      {
        produtoId: 'uuid do produto',
        quantidade: 2,
        preco_unitario: 99.8,
      },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CriarItemPedidoDto)
  itensPedido: CriarItemPedidoDto[];
}
