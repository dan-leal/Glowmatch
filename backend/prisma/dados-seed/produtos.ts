import { Categoria, SubCategoria, Prisma } from '@prisma/client';
import { idVendedor } from './usuarios';
import { v4 as uuidv4 } from 'uuid';

/*
Pessoal, o link sempre deve ter o formato: https://drive.google.com/uc?id=ID_DA_IMAGEM

Exemplo: https://drive.google.com/uc?id=1YmD_auDwzwBlHSYnNcJ4wIcNfRa7Na_o
*/
export const produtos = [
  // Produtos para diferentes tons de pele e subtons
  {
    nome: 'Base Líquida Hidratante para Pele Muito Clara',
    descricao:
      'Base hidratante de alta cobertura para peles muito claras com subtom frio.',
    preco: new Prisma.Decimal(279.0),
    estoque: 50,
    categoria: Categoria.ROSTO,
    subcategoria: SubCategoria.BASE_LIQUIDA,
    mst: 2,
    subtom: 'frio',
    masculino: false,
    barba: false,
    fotos: {
      create: [
        {
          titulo: 'base-liquida-pele-muito-clara.png',
          url: 'https://drive.google.com/uc?id=1iSvCRgv24gKB3CJtsmYPpRGXKh5P92e9',
        },
      ],
    },
  },
  {
    nome: 'Base Líquida Matte para Pele Clara',
    descricao: 'Base matte oil-free para pele clara com subtom neutro.',
    preco: new Prisma.Decimal(289.0),
    estoque: 60,
    categoria: Categoria.ROSTO,
    subcategoria: SubCategoria.BASE_LIQUIDA,
    mst: 4,
    subtom: 'neutro',
    masculino: false,
    barba: false,
    fotos: {
      create: [
        {
          titulo: 'base-liquida-matte-pele-clara.png',
          url: 'https://drive.google.com/uc?id=1FUyR5qx_HkR7PzuAB7RAQ42ESqCNJdge',
        },
      ],
    },
  },
  {
    nome: 'Base Líquida para Pele Morena',
    descricao: 'Base de longa duração para pele morena com subtom quente.',
    preco: new Prisma.Decimal(299.0),
    estoque: 70,
    categoria: Categoria.ROSTO,
    subcategoria: SubCategoria.BASE_LIQUIDA,
    mst: 6,
    subtom: 'quente',
    masculino: false,
    barba: false,
    fotos: {
      create: [
        {
          titulo: 'base-liquida-matte-pele-morena.png',
          url: 'https://drive.google.com/uc?id=1dIlkSBb1bmTridVeoPODZatia4dg_dlK',
        },
      ],
    },
  },
  {
    nome: 'Base Líquida para Pele Negra',
    descricao:
      'Base enriquecida com vitamina E para pele negra com subtom neutro.',
    preco: new Prisma.Decimal(309.0),
    estoque: 80,
    categoria: Categoria.ROSTO,
    subcategoria: SubCategoria.BASE_LIQUIDA,
    mst: 8,
    subtom: 'neutro',
    masculino: false,
    barba: false,
    fotos: {
      create: [
        {
          titulo: 'base-liquida-matte-pele-negra.png',
          url: 'https://drive.google.com/uc?id=1cpSCyaEhBXs4bE4_bwzCsJmdMhcdteft',
        },
      ],
    },
  },
  // Produtos para homens e barba
  {
    nome: 'Gel de Barbear Refrescante',
    descricao:
      'Gel de barbear com ação calmante e refrescante para todos os tipos de pele.',
    preco: new Prisma.Decimal(99.0),
    estoque: 100,
    categoria: Categoria.ACESSORIOS,
    subcategoria: SubCategoria.HIDRATANTE_FACIAL,
    masculino: true,
    barba: true,
    fotos: {
      create: [
        {
          titulo: 'papillon-gel-barbear-100ml.png',
          url: 'https://drive.google.com/uc?id=1i_L_tGm3PiKb8C-iayfTThYZ-R7i1zk3',
        },
      ],
    },
  },
  {
    nome: 'Balm Pós-Barba Hidratante',
    descricao: 'Balm pós-barba com ação calmante e hidratante.',
    preco: new Prisma.Decimal(129.0),
    estoque: 50,
    categoria: Categoria.ACESSORIOS,
    subcategoria: SubCategoria.HIDRATANTE_FACIAL,
    masculino: true,
    barba: true,
    fotos: {
      create: [
        {
          titulo: 'balm-pos-barba-hidratante.png',
          url: 'https://drive.google.com/uc?id=1i_L_tGm3PiKb8C-iayfTThYZ-R7i1zk3',
        },
      ],
    },
  },
  {
    nome: 'Creme Hidratante Facial Masculino',
    descricao: 'Creme hidratante facial para homens com FPS 30.',
    preco: new Prisma.Decimal(159.0),
    estoque: 60,
    categoria: Categoria.ROSTO,
    subcategoria: SubCategoria.HIDRATANTE_FACIAL,
    masculino: true,
    barba: false,
    fotos: {
      create: [
        {
          titulo: 'creme-hidratante-facial-masculino.png',
          url: 'https://drive.google.com/uc?id=1IXxld9oGohCZTM2mj0fOc2vrtH_YFnsI',
        },
      ],
    },
  },
  {
    nome: 'Shampoo para Barba e Cabelos',
    descricao:
      'Shampoo 2 em 1 para barba e cabelos, enriquecido com óleo de argan.',
    preco: new Prisma.Decimal(79.9),
    estoque: 80,
    categoria: Categoria.ACESSORIOS,
    subcategoria: SubCategoria.HIDRATANTE_FACIAL,
    masculino: true,
    barba: true,
    fotos: {
      create: [
        {
          titulo: 'shampoo-para-barba-e-cabelos.png',
          url: 'https://drive.google.com/uc?id=1N_b04iNHW5d7LX2YSOvqeokW_ueQhR9o',
        },
      ],
    },
  },
].map((produto) => {
  return { ...produto, vendedorId: idVendedor, id_produto: uuidv4() };
});
