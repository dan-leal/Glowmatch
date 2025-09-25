import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  ParseBoolPipe,
} from '@nestjs/common';
import { PedidoService } from './pedido.service';
import { CriarPedidoDto } from './dto/create-pedido.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Pedidos')
@Controller('pedidos')
export class PedidoController {
  constructor(private readonly pedidoService: PedidoService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo pedido' })
  create(@Body() criarPedidoDto: CriarPedidoDto) {
    return this.pedidoService.criar(criarPedidoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os pedidos' })
  findAll(
    @Query('compradorId') compradorId: string,
    @Query('ordem') ordem: 'asc' | 'desc' = 'desc',
    @Query('compraFinalizada', new ParseBoolPipe({ optional: true }))
    compraFinalizada: boolean,
  ) {
    return this.pedidoService.buscarTodos({
      compradorId,
      ordem,
      compraFinalizada,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter um pedido pelo id' })
  findOne(@Param('id') id: string) {
    return this.pedidoService.buscarPorId(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um pedido pelo id' })
  remove(@Param('id') id: string) {
    return this.pedidoService.deletar(id);
  }
}
