import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

import { StatusPedido } from '@prisma/client';
import { CriarPedidoDto } from './dto/create-pedido.dto';
import { AtualizarPedidoDto } from './dto/atualiza-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private readonly prisma: PrismaService) {}

  async criar(createPedidoDto: CriarPedidoDto) {
    const { itensPedido, ...pedidoData } = createPedidoDto;

    return this.prisma.pedido.create({
      data: {
        ...pedidoData,
        itemPedido: {
          create: itensPedido,
        },
      },
      include: {
        itemPedido: true,
      },
    });
  }

  async buscarTodos({
    compradorId,
    ordem,
    compraFinalizada,
  }: {
    compradorId?: string;
    ordem?: 'asc' | 'desc';
    compraFinalizada?: boolean;
  }) {
    return this.prisma.pedido.findMany({
      where: {
        compradorId,
        status: compraFinalizada ? StatusPedido.CONCLUIDO : undefined,
      },
      orderBy: {
        criado_em: ordem,
      },
    });
  }

  async buscarPorId(id: string) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id_pedido: id },
      include: {
        itemPedido: {
          include: {
            produto: true,
          },
        },
        pagamento: true,
      },
    });
    if (!pedido) {
      throw new NotFoundException(`Pedido com id ${id} não encontrado`);
    }
    return pedido;
  }

  async atualizar(id: string, atualizaPedidoDto: AtualizarPedidoDto) {
    return await this.prisma.pedido.update({
      where: { id_pedido: id },
      data: atualizaPedidoDto,
    });
  }

  async deletar(id: string) {
    await this.buscarPorId(id);
    return this.prisma.pedido.delete({
      where: { id_pedido: id },
    });
  }

  async atualizarEstoqueAposPedido(id: string) {
    const { itemPedido: itens } = await this.buscarPorId(id);

    for (const item of itens) {
      await this.prisma.produto.update({
        where: { id_produto: item.produtoId },
        data: {
          estoque: {
            decrement: item.quantidade,
          },
        },
      });
    }
  }
}
