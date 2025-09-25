/* eslint-disable prettier/prettier */
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateProdutoDto } from './create-produto.dto';
import { IsOptional, IsNumber, IsInt, IsBoolean, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateProdutoDto extends PartialType(CreateProdutoDto) {
  @ApiProperty({ description: 'Preço atualizado do produto', example: 99.9 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  preco?: number;

  @ApiProperty({ description: 'Preço com desconto atualizado', example: 79.9 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  preco_desconto?: number;

  @ApiProperty({ description: 'Nova quantidade em estoque', example: 50 })
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  estoque?: number;

  @ApiProperty({
    description: 'Define se o produto está ativo ou inativo',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean; 

  @ApiProperty({
    description: 'MST, escala de tom de pele',
    example: 2,
  })
  @IsOptional()
  @IsInt()
  mst?: number;

  @IsOptional()
  @IsString()
  subtom?: string; //"quente", "frio" ou "neutro"

  @IsOptional()
  @IsString()
  @ApiProperty({ description: 'Código RGB do produto (ex: FFF para branco)', example: '#FF0000', required: false })
  rgb?: string;


  
}