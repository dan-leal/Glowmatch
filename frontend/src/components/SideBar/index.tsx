"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const menuItems = [
  {
    title: "Catálogo",
    subItems: [
      "Adicionar Produto",
      "Gerenciar Produtos",
      "Completar Rascunhos",
      "Upload de Imagens",
    ],
  },
  {
    title: "Inventário",
    subItems: ["Visão Geral", "Ajustar Estoque"],
  },
  {
    title: "Preços",
    subItems: ["Gerenciar Preços", "Promoções"],
  },
  {
    title: "Relatórios",
    subItems: ["Relatório de Vendas", "Relatório de Estoque"],
  },
  {
    title: "Desempenho",
    subItems: ["Métricas de Conta", "Análise de Tráfego"],
  },
  {
    title: "Pagamentos",
    subItems: ["Faturas", "Histórico de Pagamentos"],
  },
];

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const toggleSubMenu = (title: string) => {
    setActiveItem(activeItem === title ? null : title);
  };

  return (
    <>
      {/* Linha branca com botão centralizado */}
      <div className="w-full bg-white py-4 flex justify-center shadow-md z-50 relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-rose-400 text-white px-6 py-2 rounded-lg shadow hover:bg-rose-500 transition-all"
        >
          Abrir Menu do Vendedor
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg transition-transform z-40 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="bg-rose-400 p-6 text-lg font-bold text-white">
          Menu do Vendedor
        </div>
        <ul className="space-y-3 p-4">
          {menuItems.map((item) => (
            <li key={item.title}>
              <button
                className="flex w-full items-center justify-between text-lg font-medium text-gray-700 hover:text-rose-400"
                onClick={() => toggleSubMenu(item.title)}
              >
                {item.title}
                {activeItem === item.title ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {activeItem === item.title && (
                <ul className="mt-2 border-l border-rose-300 pl-4">
                  {item.subItems.map((subItem, index) => (
                    <li
                      key={index}
                      className="cursor-pointer py-1 text-gray-600 hover:text-rose-400"
                    >
                      {subItem}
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
