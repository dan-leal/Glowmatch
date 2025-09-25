import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { PagamentoService } from './pagamento.service';
import { AtualizarPagamentoDto } from './dto/atualizar-pagamento.dto';
import { CriarPagamentoDto } from './dto/criar-pagamento.dto';

@Controller('pagamentos')
export class PagamentoController {
  constructor(private readonly pagamentoService: PagamentoService) {}

  @Get()
  async listar() {
    return await this.pagamentoService.buscarTodos();
  }

  @Get(':id')
  async ler(@Param('id') id: string) {
    const pagamento = await this.pagamentoService.buscarPorId(id);
    if (!pagamento)
      throw new HttpException('Pagamento não existe', HttpStatus.BAD_REQUEST);

    return pagamento;
  }

  @Post()
  async criar(@Body() criarPagamentoDto: CriarPagamentoDto) {
    return await this.pagamentoService.criar(criarPagamentoDto);
  }

  @Delete(':id')
  async deletar(@Param('id') id: string) {
    const pagamento = await this.pagamentoService.deletar(id);
    if (!pagamento)
      throw new HttpException('Pagamento não existe', HttpStatus.BAD_REQUEST);

    return pagamento;
  }

  @Put(':id')
  async atualizar(
    @Param('id') id: string,
    @Body() atualizarPagamento: AtualizarPagamentoDto,
  ) {
    return await this.pagamentoService.atualizar(id, atualizarPagamento);
  }
}
