import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsPositive } from 'class-validator';

export class AddCarrinhoItemDto {
  @ApiProperty({ description: 'ID do produto', example: 'uuid-do-produto' })
  @IsString()
  produtoId: string;

  @ApiProperty({ description: 'Quantidade para adicionar', example: 1 })
  @IsNumber()
  @IsPositive()
  quantidade: number;

  @ApiProperty({ description: 'Preço unitário do produto', example: 99.9 })
  @IsNumber()
  preco_unitario: number;
}
