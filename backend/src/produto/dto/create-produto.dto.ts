/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsInt, IsEnum, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';
import { Categoria, SubCategoria } from '@prisma/client';

export class CreateProdutoDto {
  @ApiProperty({ description: 'Nome do produto', example: 'Base Líquida' })
  @IsString()
  nome: string;

  @ApiProperty({
    description: 'Descrição do produto',
    example: 'Base para pele oleosa',
    required: false,
  })
  @IsOptional()
  @IsString()
  descricao?: string;

  @ApiProperty({ description: 'Preço do produto', example: 99.9 })
  @IsNumber()
  @Type(() => Number)
  preco: number;

  @ApiProperty({ description: 'Preço com desconto do produto', example: 79.9 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  preco_desconto: number;

  @ApiProperty({ description: 'Quantidade em estoque', example: 50 })
  @IsInt()
  @Type(() => Number)
  estoque: number;

  @ApiProperty({
    description: 'Categoria do produto',
    enum: Categoria,
  })
  @IsEnum(Categoria)
  categoria: Categoria;

  @ApiProperty({
    description: 'Subcategoria do produto',
    enum: SubCategoria,
    required: false,
  })
  @IsOptional()
  @IsEnum(SubCategoria)
  subcategoria?: SubCategoria;

  @ApiProperty({
    description: 'ID do vendedor',
    example: 'uuid do vendedor',
  })
  @IsString()
  vendedorId: string;

  @ApiProperty({
    description: 'Status do produto (ativo ou inativo)',
    example: true,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  ativo?: boolean; //  Novo campo, padrão `true`

  @IsOptional()
  fotos?: { titulo: string; url: string }[];

  @IsOptional()
  @Type(() => Number) //  Converte para inteiro automaticamente
  @IsInt()
  mst?: number;

  @IsOptional()
  @IsString()
  subtom?: string; //"quente", "frio" ou "neutro"

  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean) //  Converte para boolean automaticamente
  masculino?: boolean;

  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean) //  Converte para boolean automaticamente
  barba?: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: 'Código RGB do produto (ex: FFF para branco)', example: '#FF0000', required: false })
  rgb?: string;


}
