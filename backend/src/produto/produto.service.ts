/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { Categoria, SubCategoria } from '@prisma/client';
import { UpdateProdutoDto } from './dto/update-produto.dto';

@Injectable()
export class ProdutoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    data: CreateProdutoDto & { fotos?: { titulo: string; url: string }[] },

  ) {
    return this.prisma.produto.create({
      data: {
        nome: data.nome,
        descricao: data.descricao,
        preco: data.preco,
        preco_desconto: data.preco_desconto,
        estoque: data.estoque,
        categoria: data.categoria,
        subcategoria: data.subcategoria,
        vendedor: { connect: { id_usuario: data.vendedorId } },
        ativo: data.ativo ?? true, //  Garante que o produto sempre será ativo por padrão
        fotos: data.fotos ? { create: data.fotos } : undefined,
        //Novos atributos
        mst: data.mst,
        subtom: data.subtom,
        masculino: data.masculino ?? false,
        barba: data.barba ?? false,
        rgb: data.rgb, // Adicionando RGB

      },
      include: { fotos: true },
    });
  }

  async findProdutoByIdVendedor(id_vendedor: string) {
    // const vendedor = await this.prisma.usuario.findUnique({
    //   where: { id_usuario: id_vendedor, tipo_usuario: 'VENDEDOR' },
    // });

    // if (!vendedor) {
    //   throw new NotFoundException(
    //     `Vendedor com id ${id_vendedor} não encontrado ou não autorizado.`,
    //   );
    // }

    const produtos = await this.prisma.produto.findMany({
      where: { vendedor: { id_usuario: id_vendedor } },
      include: { fotos: true },
    });

    return produtos;
  }

  async findAll({
    categoria,
    subcategoria,
    mst,
    subtom,
    masculino,
    barba,
    rgb,
  }: {
    categoria?: Categoria;
    subcategoria?: SubCategoria;
    mst?: number;
    subtom?: string;
    masculino?: boolean;
    barba?: boolean;
    rgb?: string;
  }) {
    const produtos = await this.prisma.produto.findMany({
      where: {
        categoria,
        subcategoria,
        mst: mst ?? undefined, // Se não for passado, mantém undefined
        subtom: subtom ?? undefined,
        masculino: masculino ?? undefined,
        barba: barba ?? undefined,
        rgb: rgb ?? undefined, // Se não for passado, mantém undefined
      },
      include: { fotos: true }, // Inclui as fotos relacionadas ao produto
    });
  
    return produtos;
  }
  

  async findOne(id: string) {
    const produto = await this.prisma.produto.findUnique({
      where: { id_produto: id },
    });
    if (!produto) {
      throw new NotFoundException(`Produto com id ${id} não encontrado`);
    }
    const produtoFotos = await this.prisma.produtoFotos.findMany({
      where: { produtoId: id },
    });
    return { ...produto, fotos: produtoFotos };
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.produto.delete({ where: { id_produto: id } });
  }

  async updateProduto(
    id_produto: string,
    data: Partial<UpdateProdutoDto> & {
      fotos?: { titulo: string; url: string }[]; // <-- aqui está a correção
    },
  ) {
    const produtoExistente = await this.prisma.produto.findUnique({
      where: { id_produto },
      include: { fotos: true },
    });
  
    if (!produtoExistente) {
      throw new NotFoundException(`Produto com ID ${id_produto} não encontrado.`);
    }
  
    // Se houver novas fotos, remove as antigas antes de recriar
    if (data.fotos && data.fotos.length > 0) {
      await this.prisma.produtoFotos.deleteMany({
        where: { produtoId: id_produto },
      });
    }
  
    return this.prisma.produto.update({
      where: { id_produto },
      data: {
        preco: data.hasOwnProperty("preco") ? data.preco : produtoExistente.preco,
        preco_desconto: data.hasOwnProperty("preco_desconto") ? data.preco_desconto : produtoExistente.preco_desconto,
        estoque: data.hasOwnProperty("estoque") ? data.estoque : produtoExistente.estoque,
        ativo: data.hasOwnProperty("ativo") ? data.ativo : produtoExistente.ativo,
        mst: data.hasOwnProperty("mst") ? data.mst : produtoExistente.mst,
        subtom: data.hasOwnProperty("subtom") ? data.subtom : produtoExistente.subtom,
        rgb: data.hasOwnProperty("rgb") ? data.rgb : produtoExistente.rgb,
        fotos: data.fotos ? { create: data.fotos } : undefined,
      },
      include: { fotos: true },
    });
  }
  
}
