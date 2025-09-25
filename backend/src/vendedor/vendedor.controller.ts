import { Controller, Get, Param, Query } from '@nestjs/common';
import { VendedorService } from './vendedor.service';
import { QueryBuscaProduto } from './dto/query-busca-produtos.dto';
import { QueryBuscaVendas } from './dto/query-busca-vendas.dto';

@Controller('vendedor')
export class VendedorController {
  constructor(private readonly vendedorService: VendedorService) {}

  @Get('/produtos')
  async listarProdutos(@Query() query: QueryBuscaProduto) {
    return await this.vendedorService.buscaProdutos(query);
  }

  @Get('/vendas')
  async listaVendas(@Query() query: QueryBuscaVendas) {
    return await this.vendedorService.buscaVendas(query);
  }

  @Get('/vendas-por-mes/:vendedorId')
  async vendasPorMes(@Param('vendedorId') vendedorId: string) {
    return await this.vendedorService.vendasPorMes(vendedorId);
  }

  @Get('/produtos-mais-vendidos/:vendedorId')
  async produtosMaisVendidos(@Param('vendedorId') vendedorId: string) {
    return await this.vendedorService.produtosMaisVendidos(vendedorId);
  }
}
