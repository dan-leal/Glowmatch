import { IsEnum, IsOptional, IsUUID } from 'class-validator';

export class QueryBuscaVendas {
  @IsUUID()
  vendedorId: string;

  @IsOptional()
  @IsEnum(['asc', 'desc'])
  ordem?: string;
}
