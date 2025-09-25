import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import Sidebar from "..";

describe("Sidebar", () => {
  // test("renders menu button and sidebar", () => {
  //   render(<Sidebar />);

  //   const menuButton = screen.getByRole("button");
  //   expect(menuButton).toBeInTheDocument();

  //   fireEvent.click(menuButton);
  //   expect(screen.getByText("Menu do Vendedor")).toBeInTheDocument();
  // });

  // test("opens and closes submenus when clicking on items", () => {
  //   render(<Sidebar />);

  //   const catalogButton = screen.getByText("Catálogo");
  //   fireEvent.click(catalogButton);

  //   expect(screen.getByText("Adicionar Produto")).toBeInTheDocument();
  //   expect(screen.getByText("Gerenciar Produtos")).toBeInTheDocument();

  //   fireEvent.click(catalogButton);
  //   expect(screen.queryByText("Adicionar Produto")).not.toBeInTheDocument();
  // });

  test("toggles submenu correctly", () => {
    render(<Sidebar />);

    // Clica no item "Inventário"
    const inventoryButton = screen.getByText("Inventário");
    fireEvent.click(inventoryButton);

    // Verifica que o submenu de "Inventário" está visível
    expect(screen.getByText("Visão Geral")).toBeInTheDocument();

    // Clica novamente para fechar o submenu
    fireEvent.click(inventoryButton);
    expect(screen.queryByText("Visão Geral")).not.toBeInTheDocument();
  });

  // test("opens sidebar when button is clicked", () => {
  //   render(<Sidebar />);

  //   const sidebar = screen.getByRole("navigation");
  //   expect(sidebar).toHaveClass("-translate-x-full");

  //   const menuButton = screen.getByRole("button");
  //   fireEvent.click(menuButton);

  //   expect(sidebar).toHaveClass("translate-x-0");
  // });

  // test("close sidebar when clicking the menu button again", () => {
  //   render(<Sidebar />);

  //   const menuButton = screen.getByRole("button");
  //   fireEvent.click(menuButton);
  //   const sidebar = screen.getByRole("navigation");
  //   expect(sidebar).toHaveClass("translate-x-0");

  //   fireEvent.click(menuButton);
  //   expect(sidebar).toHaveClass("-translate-x-full");
  // });
});
