import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AtualizarPagamentoDto } from './dto/atualizar-pagamento.dto';
import { CriarPagamentoDto } from './dto/criar-pagamento.dto';
import { Pagamento, Prisma } from '@prisma/client';

@Injectable()
export class PagamentoService {
  constructor(private readonly prisma: PrismaService) {}

  async criar(criaPagamentoDto: CriarPagamentoDto): Promise<Pagamento> {
    return this.prisma.pagamento.create({
      data: {
        pedido_id: criaPagamentoDto.pedido_id,
        metodo: criaPagamentoDto.metodo,
        valor: new Prisma.Decimal(criaPagamentoDto.valor),
        status: criaPagamentoDto.status,
      },
    });
  }

  async buscarTodos(): Promise<Pagamento[]> {
    return this.prisma.pagamento.findMany();
  }

  async buscarPorId(id: string): Promise<Pagamento | null> {
    return this.prisma.pagamento.findUnique({ where: { id_pagamento: id } });
  }

  async deletar(id: string): Promise<Pagamento> {
    return this.prisma.pagamento.delete({ where: { id_pagamento: id } });
  }

  async atualizar(id: string, atualizarPagamento: AtualizarPagamentoDto) {
    return this.prisma.pagamento.update({
      where: { id_pagamento: id },
      data: atualizarPagamento,
    });
  }
}
