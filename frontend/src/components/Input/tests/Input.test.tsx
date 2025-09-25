import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "..";

describe("Input Component", () => {
  test("deve renderizar o label corretamente", () => {
    render(<Input label="Nome" />);

    expect(screen.getByText("Nome")).toBeInTheDocument();
  });

  test("deve renderizar o placeholder corretamente", () => {
    render(<Input label="Email" placeholder="Digite seu email" />);

    expect(screen.getByPlaceholderText("Digite seu email")).toBeInTheDocument();
  });

  test("deve exibir a mensagem de erro quando fornecida", () => {
    render(<Input label="Senha" mensagemErro="Campo obrigatório" />);

    expect(screen.getByText("Campo obrigatório")).toBeInTheDocument();
  });

  test("não deve exibir a mensagem de erro se não for fornecida", () => {
    render(<Input label="Senha" />);

    expect(screen.queryByText("Campo obrigatório")).not.toBeInTheDocument();
  });

  test("deve permitir que o usuário digite no input", async () => {
    render(<Input label="Usuário" />);

    const inputElement = screen.getByRole("textbox");

    await userEvent.type(inputElement, "MeuTexto");

    expect(inputElement).toHaveValue("MeuTexto");
  });
});
