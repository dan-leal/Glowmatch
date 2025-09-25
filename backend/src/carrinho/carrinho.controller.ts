import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CarrinhoService } from './carrinho.service';
import { AddCarrinhoItemDto } from './dto/create-carrinho.dto';

@ApiTags('Carrinho')
@Controller('carrinho')
export class CarrinhoController {
  constructor(private readonly carrinhoService: CarrinhoService) {}

  @Get(':usuarioId')
  @ApiOperation({ summary: 'Obter carrinho do usuário' })
  getCarrinho(@Param('usuarioId') usuarioId: string) {
    return this.carrinhoService.getCarrinho(usuarioId);
  }

  @Post(':usuarioId/adicionar')
  @ApiOperation({ summary: 'Adicionar item ao carrinho' })
  addItem(
    @Param('usuarioId') usuarioId: string,
    @Body() addItemDto: AddCarrinhoItemDto,
  ) {
    return this.carrinhoService.addItem(usuarioId, addItemDto);
  }

  @Patch(':usuarioId/atualizar/:produtoId')
  @ApiOperation({ summary: 'Atualizar quantidade do item do carrinho' })
  updateItem(
    @Param('usuarioId') usuarioId: string,
    @Param('produtoId') produtoId: string,
    @Body('quantidade') quantidade: number,
  ) {
    return this.carrinhoService.updateItem(usuarioId, produtoId, quantidade);
  }

  @Delete(':usuarioId/:produtoId')
  @ApiOperation({ summary: 'Remover item do carrinho' })
  removeItem(
    @Param('usuarioId') usuarioId: string,
    @Param('produtoId') produtoId: string,
  ) {
    return this.carrinhoService.removeItem(usuarioId, produtoId);
  }
}
