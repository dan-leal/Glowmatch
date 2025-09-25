import { MetodoPagamento, StatusPagamento, StatusPedido } from '@prisma/client';
import { idComprador } from './usuarios';
import { produtos } from './produtos';

const [prod1, prod2, prod3] = produtos;

export const vendas = [
  {
    criado_em: new Date('2025-01-11'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total:
      Number(prod1.preco) * 3 +
      Number(prod2.preco) * 7 +
      Number(prod3.preco) * 1,

    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 3,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod2.id_produto,
          quantidade: 7,
          preco_unitario: prod2.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 1,
          preco_unitario: prod3.preco,
        },
      ],
    },

    pagamento: {
      create: {
        valor:
          Number(prod1.preco) * 3 +
          Number(prod2.preco) * 7 +
          Number(prod3.preco) * 1,
        metodo: MetodoPagamento.PIX,
        status: StatusPagamento.APROVADO,
      },
    },
  },
  {
    criado_em: new Date('2025-01-11'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod2.preco) * 2,
    itemPedido: {
      create: [
        {
          produtoId: prod2.id_produto,
          quantidade: 2,
          preco_unitario: prod2.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod2.preco) * 2,
        metodo: MetodoPagamento.PIX,
        status: StatusPagamento.APROVADO,
      },
    },
  },
  {
    criado_em: new Date('2025-01-25'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod2.preco) * 2 + Number(prod3.preco) * 1,

    itemPedido: {
      create: [
        {
          produtoId: prod2.id_produto,
          quantidade: 2,
          preco_unitario: prod2.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 1,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod2.preco) * 2 + Number(prod3.preco) * 1,
        metodo: MetodoPagamento.CARTAO_CREDITO,
        status: StatusPagamento.APROVADO,
      },
    },
  },
  {
    criado_em: new Date('2025-01-28'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 5,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
        metodo: MetodoPagamento.CARTAO_CREDITO,
        status: StatusPagamento.APROVADO,
      },
    },
  },
  {
    criado_em: new Date('2025-02-30'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total:
      Number(prod1.preco) * 1 +
      Number(prod2.preco) * 2 +
      Number(prod3.preco) * 1,

    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod2.id_produto,
          quantidade: 2,
          preco_unitario: prod2.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 1,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor:
          Number(prod1.preco) * 1 +
          Number(prod2.preco) * 2 +
          Number(prod3.preco) * 1,
        metodo: MetodoPagamento.BOLETO,
        status: StatusPagamento.APROVADO,
      },
    },
  },
  {
    criado_em: new Date('2025-02-01'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total:
      Number(prod1.preco) * 2 +
      Number(prod2.preco) * 1 +
      Number(prod3.preco) * 20,

    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 2,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod2.id_produto,
          quantidade: 1,
          preco_unitario: prod2.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 20,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor:
          Number(prod1.preco) * 2 +
          Number(prod2.preco) * 1 +
          Number(prod3.preco) * 20,
        metodo: MetodoPagamento.BOLETO,
        status: StatusPagamento.APROVADO,
      },
    },
  },

  {
    criado_em: new Date('2025-02-07'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) * 1,
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) * 1,
        metodo: MetodoPagamento.PIX,
        status: StatusPagamento.APROVADO,
      },
    },
  },

  {
    criado_em: new Date('2025-02-15'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 5,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
        metodo: MetodoPagamento.CARTAO_CREDITO,
        status: StatusPagamento.APROVADO,
      },
    },
  },

  {
    criado_em: new Date('2025-03-16'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) + Number(prod3.preco),
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 1,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) + Number(prod3.preco),
        metodo: MetodoPagamento.PIX,
        status: StatusPagamento.APROVADO,
      },
    },
  },

  {
    criado_em: new Date('2025-03-01'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 5,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
        metodo: MetodoPagamento.CARTAO_CREDITO,
        status: StatusPagamento.APROVADO,
      },
    },
  },

  {
    criado_em: new Date('2025-03-11'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 5,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
        metodo: MetodoPagamento.CARTAO_CREDITO,
        status: StatusPagamento.APROVADO,
      },
    },
  },

  {
    criado_em: new Date('2025-03-17'),
    status: StatusPedido.CONCLUIDO,
    compradorId: idComprador,
    valor_total: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
    itemPedido: {
      create: [
        {
          produtoId: prod1.id_produto,
          quantidade: 1,
          preco_unitario: prod1.preco,
        },
        {
          produtoId: prod3.id_produto,
          quantidade: 5,
          preco_unitario: prod3.preco,
        },
      ],
    },
    pagamento: {
      create: {
        valor: Number(prod1.preco) * 1 + Number(prod3.preco) * 5,
        metodo: MetodoPagamento.CARTAO_CREDITO,
        status: StatusPagamento.APROVADO,
      },
    },
  },
];
