import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { QueryBuscaProduto } from './dto/query-busca-produtos.dto';
import { StatusPedido } from '@prisma/client';
import { QueryBuscaVendas } from './dto/query-busca-vendas.dto';

@Injectable()
export class VendedorService {
  constructor(private readonly prisma: PrismaService) {}

  async buscaProdutos(query: QueryBuscaProduto) {
    return this.prisma.produto.findMany({
      where: {
        vendedorId: query.vendedorId ?? undefined,
        nome: query.nome ?? undefined,
        estoque: {
          lt: query.estoqueMenorQue ?? undefined,
          gt: query.estoqueMaiorQue ?? undefined,
          equals: query.estoque ?? undefined,
        },
      },
      orderBy: {
        estoque: query.ordem ?? undefined,
      },
      include: {
        fotos: true,
      },
    });
  }

  async vendasPorMes(vendedorId: string) {
    const vendasPorMes = await this.prisma.$queryRaw<
      { mes: string; quantidade: bigint }[]
    >`SELECT 
      TO_CHAR("Pedido"."criado_em", 'YYYY-MM') AS mes,
      COUNT(DISTINCT "Pedido"."id_pedido") AS quantidade
      FROM "Pedido"
      JOIN "ItemPedido" ON "ItemPedido"."pedidoId" = "Pedido"."id_pedido"
      JOIN "Produto" ON "Produto"."id_produto" = "ItemPedido"."produtoId"
      WHERE "Pedido"."status" = 'CONCLUIDO'
        AND "Produto"."vendedorId" = ${vendedorId}
      GROUP BY mes
      ORDER BY mes ASC;
      `;

    const MESES_PT = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];

    const meses: string[] = [];
    const quantidades: number[] = [];

    for (const item of vendasPorMes) {
      const [, mesStr] = item.mes.split('-');
      const nomeMes = MESES_PT[parseInt(mesStr) - 1];
      meses.push(`${nomeMes}`);
      quantidades.push(Number(item.quantidade));
    }

    return {
      meses,
      quantidades,
    };
  }

  async produtosMaisVendidos(vendedorId: string) {
    const produtosMaisVendidos = await this.prisma.$queryRaw<
      { nome: string; total_vendido: number; id_produto: string }[]
    >`SELECT 
      p.nome,
      p.id_produto,
      SUM(ip.quantidade) AS total_vendido
    FROM "ItemPedido" ip
    JOIN "Produto" p ON p."id_produto" = ip."produtoId"
    JOIN "Pedido" ped ON ped."id_pedido" = ip."pedidoId"
    WHERE p."vendedorId" = ${vendedorId}
      AND ped.status = 'CONCLUIDO'
    GROUP BY p.nome, p.id_produto
    ORDER BY total_vendido DESC
    LIMIT 5;
    `;

    return produtosMaisVendidos.map(({ nome, total_vendido, id_produto }) => {
      return { id_produto, nome, total_vendido: Number(total_vendido) };
    });
  }

  async buscaVendas(query: QueryBuscaVendas) {
    const vendas = await this.prisma.pedido.findMany({
      where: {
        status: StatusPedido.CONCLUIDO, // Apenas pedidos concluídos
        itemPedido: {
          some: {
            produto: {
              vendedorId: query.vendedorId, // Pelo menos um produto do vendedor no pedido
            },
          },
        },
      },
      orderBy: {
        criado_em: 'desc',
      },

      include: {
        itemPedido: {
          where: {
            produto: {
              vendedorId: query.vendedorId, // Retorna apenas os produtos do vendedor
            },
          },
          select: {
            quantidade: true,
            preco_unitario: true,
            produto: {
              select: {
                id_produto: true,
                nome: true,
                fotos: { select: { url: true, titulo: true } },
                categoria: true,
              },
            },
          },
        },
      },
    });

    const clientes = await this.prisma.usuario.findMany({
      where: {
        pedidos: {
          some: {
            status: StatusPedido.CONCLUIDO,
            itemPedido: {
              some: {
                produto: {
                  vendedorId: query.vendedorId,
                },
              },
            },
          },
        },
      },
    });

    const valorTotalVendas = vendas.reduce((total, pedido) => {
      const totalPedido = pedido.itemPedido.reduce((subTotal, item) => {
        return subTotal + item.quantidade * Number(item.preco_unitario);
      }, 0);
      return total + totalPedido;
    }, 0);

    return {
      valor_total_vendas: valorTotalVendas,
      quantidade_vendas: vendas.length,
      quantidade_clientes: clientes.length,
      vendas,
    };
  }
}
