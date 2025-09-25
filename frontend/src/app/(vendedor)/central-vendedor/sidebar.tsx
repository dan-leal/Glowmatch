"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { FaBars, FaChevronDown, FaChevronUp, FaTimes } from "react-icons/fa";

const menuItems = [
  {
    title: "Catálogo",
    subItems: [
      { label: "Adicionar Produto", path: "/central-vendedor/add-produto" },
      { label: "Gerenciar Produtos", path: "/central-vendedor" },
    ],
  },
  {
    title: "Inventário",
    subItems: [
      { label: "Visão Geral", path: "#" },
      { label: "Ajustar Estoque", path: "/central-vendedor/ajustar-estoque" },
    ],
  },
  {
    title: "Preços",
    subItems: [
      { label: "Gerenciar Preços", path: "#" },
      { label: "Promoções", path: "#" },
    ],
  },
  {
    title: "Relatórios",
    subItems: [
      {
        label: "Relatório de Vendas",
        path: "/central-vendedor/relatorio-vendas",
      },
      {
        label: "Relatório de Estoque",
        path: "/central-vendedor/relatorio-estoque",
      },
    ],
  },
  {
    title: "Desempenho",
    subItems: [
      { label: "Métricas de Conta", path: "#" },
      { label: "Análise de Tráfego", path: "#" },
    ],
  },
  {
    title: "Pagamentos",
    subItems: [
      { label: "Faturas", path: "#" },
      { label: "Histórico de Pagamentos", path: "#" },
    ],
  },
];

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const pathname = usePathname();

  // Fecha o menu automaticamente ao mudar de rota
  useEffect(() => {
    setMenuOpen(false);
    setActiveItem(null); // também fecha os submenus, se quiser
  }, [pathname]);

  const toggleSubMenu = (title: string) => {
    setActiveItem(activeItem === title ? null : title);
  };

  return (
    <>
      {/* Botão centralizado em linha branca */}
      <div className="w-full bg-white py-4 flex justify-center z-50">
        <button
          className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-2 rounded-lg transition-all"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Fechar Menu do Vendedor" : "Abrir Menu do Vendedor"}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-white shadow-lg transition-transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } z-40 w-80`}
      >
        {/* Cabeçalho da Sidebar */}
        <div className="flex items-center justify-between bg-rose-400 p-6 text-lg font-bold text-white">
          <span>Menu do Vendedor</span>
          <button
            className="text-white hover:text-gray-300"
            onClick={() => setMenuOpen(false)}
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Menu interno */}
        <ul className="space-y-3 p-4">
          {menuItems.map((item) => (
            <li key={item.title}>
              <button
                className="flex w-full items-center justify-between text-lg font-medium text-gray-700 hover:text-rose-400"
                onClick={() => toggleSubMenu(item.title)}
              >
                {item.title}
                {activeItem === item.title ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </button>
              {activeItem === item.title && (
                <ul className="mt-2 border-l border-rose-300 pl-4">
                  {item.subItems.map((subItem) => (
                    <li
                      key={subItem.label}
                      className="cursor-pointer py-1 text-gray-600 hover:text-rose-400"
                    >
                      <Link href={subItem.path}>{subItem.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
