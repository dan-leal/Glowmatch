import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddCarrinhoItemDto } from './dto/create-carrinho.dto';

@Injectable()
export class CarrinhoService {
  constructor(private prisma: PrismaService) {}

  async getCarrinho(usuarioId: string) {
    const carrinho = await this.prisma.carrinho.findUnique({
      where: { usuarioId },
      include: { itens: true },
    });
    if (!carrinho) {
      throw new NotFoundException(
        `Carrinho do usuário ${usuarioId} não encontrado`,
      );
    }
    return carrinho;
  }

  async addItem(usuarioId: string, addItemDto: AddCarrinhoItemDto) {
    let carrinho = await this.prisma.carrinho.findUnique({
      where: { usuarioId },
    });
    if (!carrinho) {
      carrinho = await this.prisma.carrinho.create({
        data: { usuarioId },
      });
    }

    const itemExistente = await this.prisma.carrinhoItem.findFirst({
      where: {
        carrinho: { id_carrinho: carrinho.id_carrinho },
        produtoId: addItemDto.produtoId,
      },
    });

    if (itemExistente) {
      return this.prisma.carrinhoItem.update({
        where: { id: itemExistente.id },
        data: { quantidade: itemExistente.quantidade + addItemDto.quantidade },
      });
    }

    return this.prisma.carrinhoItem.create({
      data: {
        carrinho: { connect: { id_carrinho: carrinho.id_carrinho } },
        produto: { connect: { id_produto: addItemDto.produtoId } },
        quantidade: addItemDto.quantidade,
        preco_unitario: addItemDto.preco_unitario,
      },
    });
  }

  async updateItem(usuarioId: string, produtoId: string, quantidade: number) {
    const carrinho = await this.prisma.carrinho.findUnique({
      where: { usuarioId },
    });
    if (!carrinho) {
      throw new NotFoundException(
        `Carrinho do usuário ${usuarioId} não encontrado`,
      );
    }
    const item = await this.prisma.carrinhoItem.findFirst({
      where: {
        carrinho: { id_carrinho: carrinho.id_carrinho },
        produtoId,
      },
    });
    if (!item) {
      throw new NotFoundException(
        `Item com produto ${produtoId} não encontrado no carrinho`,
      );
    }
    return this.prisma.carrinhoItem.update({
      where: { id: item.id },
      data: { quantidade },
    });
  }

  async removeItem(usuarioId: string, produtoId: string) {
    const carrinho = await this.prisma.carrinho.findUnique({
      where: { usuarioId },
    });
    if (!carrinho) {
      throw new NotFoundException(
        `Carrinho do usuário ${usuarioId} não encontrado`,
      );
    }
    const item = await this.prisma.carrinhoItem.findFirst({
      where: {
        carrinho: { id_carrinho: carrinho.id_carrinho },
        produtoId,
      },
    });
    if (!item) {
      throw new NotFoundException(
        `Item com produto ${produtoId} não encontrado no carrinho`,
      );
    }
    return this.prisma.carrinhoItem.delete({
      where: { id: item.id },
    });
  }
}
