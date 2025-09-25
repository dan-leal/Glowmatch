import { PrismaClient, Usuario } from '@prisma/client';
import { CreateProdutoDto } from '../src/produto/dto/create-produto.dto';
import { usuarios } from './dados-seed/usuarios';
import { produtos } from './dados-seed/produtos';
import { vendas } from './dados-seed/vendas';

const prisma = new PrismaClient();
async function main() {
  // cria usuários e produtos
  await prisma.usuario.createMany({
    data: usuarios as Usuario[],
    skipDuplicates: true,
  });

  // seleciona o id do vendedor admin
  const vendedor = await prisma.usuario.findUnique({
    where: { email: 'admin@email.com' },
  });

  if (!vendedor) {
    throw new Error('Vendedor not found');
  }

  for (const produto of produtos) {
    await prisma.produto.create({
      data: {
        ...produto,
        preco_desconto:
          'preco_desconto' in produto
            ? ((produto.preco_desconto ?? produto.preco) as number)
            : (produto.preco as unknown as number), // Ensure preco_desconto is set
      },
    });
  }

  for (const venda of vendas) {
    await prisma.pedido.create({ data: venda });
  }

  // cria um array de fotos para feature de IA
  const ArrayFotos = [
    {
      titulo: 'mac_sku_NY9N70_1x1_0.png',
      url: 'https://drive.google.com/uc?id=1PjvKIdIeWscFNdV4b62NKIF4o3VNNn3k',
    },
  ];

  // cria o batom IA para mockar a feature de IA
  const batomIA: CreateProdutoDto & {
    fotos?: { titulo: string; url: string }[];
  } = {
    nome: 'Batom IA',
    descricao: 'Batom inteligência artificial',
    preco: 59.0,
    preco_desconto: 59.0,
    estoque: 10,
    categoria: 'LABIOS',
    subcategoria: 'BATOM_LIQUIDO',
    vendedorId: vendedor.id_usuario,
    rgb: '#ff0000',
    fotos: ArrayFotos,
  };

  await prisma.produto.create({
    data: {
      nome: batomIA.nome,
      descricao: batomIA.descricao,
      preco: batomIA.preco,
      preco_desconto: batomIA.preco_desconto,
      estoque: batomIA.estoque,
      categoria: batomIA.categoria,
      subcategoria: batomIA.subcategoria,
      vendedor: { connect: { id_usuario: batomIA.vendedorId } },
      rgb: batomIA.rgb,
      fotos: { create: batomIA.fotos },
    },
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
