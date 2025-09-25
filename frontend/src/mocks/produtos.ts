import { Produto } from "../types";

export const mockProdutos: Produto[] = [
  {
    id_produto: "lipstick-1",
    categoria: "Boca",
    subcategoria: "Batom Líquido",

    fotos: [
      {
        titulo: "batom-vermelho",
        url: "https://www.svgrepo.com/show/400507/mouth.svg",
      },
      {
        titulo: "batom-vermelho-detalhe",
        url: "https://www.svgrepo.com/show/400507/mouth.svg",
      },
    ],
    nome: "Batom Líquido Vermelho",
    preco: 49.9,
    preco_desconto: 39.9,
    descricao: "Batom líquido com acabamento matte e longa duração.",
    estoque: 20,
    opcoes: 3,
    vendido: "",
    usuario_id: "",
  },
  {
    id_produto: "mascara-1",
    categoria: "Olhos",
    subcategoria: "Máscara de Cílios",
    fotos: [
      {
        titulo: "mascara-cilios",
        url: "https://www.svgrepo.com/show/183887/eye-eyelash.svg",
      },
    ],
    nome: "Máscara de Cílios The Colossal",
    preco: 54.9,
    preco_desconto: 40.9,
    descricao: "Máscara de cílios que garante volume intenso e duradouro.",
    estoque: 3,
    opcoes: 1,
    vendido: "",
    usuario_id: "",
  },
  {
    id_produto: "mascara-2",
    categoria: "Olhos",
    subcategoria: "Máscara de Cílios",
    fotos: [
      {
        titulo: "mascara-cilios",
        url: "https://www.svgrepo.com/show/183887/eye-eyelash.svg",
      },
    ],
    nome: "Máscara de Cílios The Colossal",
    preco: 54.9,
    preco_desconto: 40.9,
    descricao: "Máscara de cílios que garante volume intenso e duradouro.",
    estoque: 12,
    opcoes: 1,
    vendido: "",
    usuario_id: "",
  },
  {
    id_produto: "base-1",
    categoria: "Rosto",
    subcategoria: "Base Líquida",
    fotos: [
      {
        titulo: "base-makeup",
        url: "https://www.svgrepo.com/show/176624/face-mask-medical.svg",
      },
    ],
    nome: "Base Líquida Matte",
    preco: 69.9,
    preco_desconto: 59.9,
    descricao: "Base líquida com acabamento matte e cobertura média.",
    estoque: 35,
    opcoes: 5,
    vendido: "",
    usuario_id: "",
  },
];
