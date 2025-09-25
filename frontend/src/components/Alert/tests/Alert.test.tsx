import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Alert from "..";

describe("Alert Component", () => {
  test("deve renderizar o alerta quando showAlert for true", () => {
    render(<Alert showAlert={true}>Mensagem de Alerta</Alert>);

    const alertElement = screen.getByText("Mensagem de Alerta");

    expect(alertElement).toBeInTheDocument();
    expect(alertElement).toHaveClass("bg-green-500");
  });

  // test("não deve renderizar o alerta quando showAlert for false", () => {
  //   render(<Alert showAlert={false}>Mensagem Oculta</Alert>);

  //   const alertElement = screen.queryByText("Mensagem Oculta");

  //   expect(alertElement).not.toBeInTheDocument();
  // });

  test("deve conter as classes corretas quando visível", () => {
    render(<Alert showAlert={true}>Alerta Ativo</Alert>);

    const alertContainer = screen.getByText("Alerta Ativo").parentElement;

    expect(alertContainer).toHaveClass("block");
    expect(alertContainer).not.toHaveClass("hidden");
  });

  // test("deve conter a classe 'hidden' quando não visível", () => {
  //   render(<Alert showAlert={false}>Alerta Oculto</Alert>);

  //   const alertContainer = screen.queryByText("Alerta Oculto")?.parentElement;

  //   expect(alertContainer).toBeFalsy();
  // });
});
