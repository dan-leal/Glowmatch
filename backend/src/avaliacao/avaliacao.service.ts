/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAvaliacaoDto } from './dto/create-avaliacao.dto';
import { UpdateAvaliacaoDto } from './dto/update-avaliacao.dto';

@Injectable()
export class AvaliacaoService {
  constructor(private readonly prisma: PrismaService) {}

  async criar(data: CreateAvaliacaoDto) {
    return this.prisma.avaliacao.create({ data });
  }

  async listarPorProduto(produtoId: string) {
    return this.prisma.avaliacao.findMany({
      where: { produtoId },
      select: {
        id_avaliacao: true,
        nota: true,
        comentario: true,
        criado_em: true,
        usuarioId: true, // Retorna o ID do usuário
        usuario: { select: { nome_usuario: true } }, // Retorna o nome do usuário
      },
    });
  }
  

  async atualizar(id_avaliacao: string, data: UpdateAvaliacaoDto) {
    // Busca a avaliação
    const avaliacao = await this.prisma.avaliacao.findUnique({
      where: { id_avaliacao },
      select: { usuarioId: true },
    });

    if (!avaliacao) {
      throw new Error('Avaliação não encontrada.');
    }

    // Verifica se o usuário passado na requisição é o dono da avaliação
    if (avaliacao.usuarioId !== data.usuarioId) {
      throw new Error('Você só pode atualizar suas próprias avaliações.');
    }

    return this.prisma.avaliacao.update({
      where: { id_avaliacao },
      data,
    });
  }

  async deletar(id_avaliacao: string, usuarioId: string) {
    const avaliacao = await this.prisma.avaliacao.findUnique({
      where: { id_avaliacao },
      select: { usuarioId: true },
    });

    if (!avaliacao) throw new Error("Avaliação não encontrada.");

    if (avaliacao.usuarioId !== usuarioId) {
      throw new Error("Você só pode deletar suas próprias avaliações.");
    }

    return this.prisma.avaliacao.delete({ where: { id_avaliacao } });
  }
}
