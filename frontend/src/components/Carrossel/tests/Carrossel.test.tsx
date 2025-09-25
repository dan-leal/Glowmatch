import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Carrossel from "..";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

const produtosMock = [
  {
    id: "1",
    nome: "Produto 1",
    preco: "100",
    categoria: "Boca",
    subcategoria: "Lábios carnudos",
    descricao: "TESTE",
    preco_desconto: "20",
    em_estoque: true,
    opcoes: 1,
    vendido: "Sim",
    usuario_id: "1",
    fotos: [
      { titulo: "Imagem 1", src: "https://via.placeholder.com/150" },
      { titulo: "Imagem 2", src: "https://via.placeholder.com/150" },
    ],
  },
  {
    id: "2",
    nome: "Produto 2",
    preco: "200",
    categoria: "Boca",
    subcategoria: "Lábios carnudos",
    descricao: "TESTE",
    preco_desconto: "20",
    em_estoque: true,
    opcoes: 1,
    vendido: "Sim",
    usuario_id: "1",
    fotos: [
      { titulo: "Imagem 1", src: "https://via.placeholder.com/150" },
      { titulo: "Imagem 2", src: "https://via.placeholder.com/150" },
    ],
  },
  {
    id: "3",
    nome: "Produto 3",
    preco: "300",
    categoria: "Boca",
    subcategoria: "Lábios carnudos",
    descricao: "TESTE",
    preco_desconto: "20",
    em_estoque: true,
    opcoes: 1,
    vendido: "Sim",
    usuario_id: "1",
    fotos: [
      { titulo: "Imagem 1", src: "https://via.placeholder.com/150" },
      { titulo: "Imagem 2", src: "https://via.placeholder.com/150" },
    ],
  },
];

describe("Carrossel Component", () => {
  test("deve renderizar o título corretamente", () => {
    render(<Carrossel produtos={produtosMock} titulo="Destaques" />);

    expect(screen.getByText("Destaques")).toBeInTheDocument();
  });

  test("deve renderizar os produtos corretamente", () => {
    render(<Carrossel produtos={produtosMock} titulo="Destaques" />);

    produtosMock.forEach((produto) => {
      expect(screen.getByText(produto.nome)).toBeInTheDocument();
    });
  });

  // test("deve navegar para o próximo item ao clicar no botão direito", () => {
  //   render(<Carrossel produtos={produtosMock} titulo="Destaques" />);

  //   const nextButton = screen.getByRole("button", { name: /right/i });

  //   fireEvent.click(nextButton);

  //   expect(screen.getByText("Produto 1")).toBeInTheDocument();
  // });

  // test("deve navegar para o item anterior ao clicar no botão esquerdo", () => {
  //   render(<Carrossel produtos={produtosMock} titulo="Destaques" />);

  //   const prevButton = screen.getByRole("button", { name: /left/i });

  //   fireEvent.click(prevButton);

  //   expect(screen.getByText("Produto 5")).toBeInTheDocument();
  // });
});
