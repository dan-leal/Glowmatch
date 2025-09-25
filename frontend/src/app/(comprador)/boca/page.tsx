"use client";

import CardProduto from "@/components/CardProduto";
import { useListaLabios } from "@/hooks/useListaBoca";
import { useState } from "react";

export default function LabiosPage() {
  const { produtosLabios, isLoading, isError } = useListaLabios();

  const [filtros, setFiltros] = useState({
    precoMin: "",
    precoMax: "",
    subcategoria: "",
    desconto: false,
  });

  if (isLoading) return <h5>Carregando...</h5>;
  if (isError) return <h5>Erro ao carregar produtos de lábios</h5>;

  // Aplicando filtros nos produtos da categoria "LABIOS"
  const produtosFiltrados = produtosLabios.filter((produto) => {
    return (
      (filtros.subcategoria
        ? produto.subcategoria.toLowerCase() ===
          filtros.subcategoria.toLowerCase()
        : true) &&
      (filtros.desconto ? produto.preco_desconto !== produto.preco : true) &&
      (filtros.precoMin
        ? produto.preco >= parseFloat(filtros.precoMin)
        : true) &&
      (filtros.precoMax ? produto.preco <= parseFloat(filtros.precoMax) : true)
    );
  });

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-3xl font-bold">Produtos para Lábios</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {/* Painel de Filtros */}
        <div className="rounded-lg bg-white p-4 shadow-md">
          <h2 className="mb-4 text-lg font-semibold">Filtros</h2>

          <label className="mb-2 block">
            Subcategoria:
            <select
              className="w-full rounded-sm border p-2"
              value={filtros.subcategoria}
              onChange={(e) =>
                setFiltros((prev) => ({
                  ...prev,
                  subcategoria: e.target.value,
                }))
              }
            >
              <option value="">Todas</option>
              <option value="BATOM_LIQUIDO">Batom Líquido</option>
              <option value="LIP_BALM">Lip Balm</option>
            </select>
          </label>

          <label className="mb-2 block">
            Preço Mínimo:
            <input
              type="number"
              className="w-full rounded-sm border p-2"
              placeholder="R$"
              value={filtros.precoMin}
              onChange={(e) =>
                setFiltros((prev) => ({ ...prev, precoMin: e.target.value }))
              }
            />
          </label>

          <label className="mb-2 block">
            Preço Máximo:
            <input
              type="number"
              className="w-full rounded-sm border p-2"
              placeholder="R$"
              value={filtros.precoMax}
              onChange={(e) =>
                setFiltros((prev) => ({ ...prev, precoMax: e.target.value }))
              }
            />
          </label>

          <label className="mb-4 block items-center">
            <input
              type="checkbox"
              checked={filtros.desconto}
              onChange={() =>
                setFiltros((prev) => ({ ...prev, desconto: !prev.desconto }))
              }
            />
            <span className="ml-2">Apenas com desconto</span>
          </label>
        </div>

        {/* Lista de Produtos */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-3 lg:grid-cols-3">
          {produtosFiltrados.length > 0 ? (
            produtosFiltrados.map((produto) => (
              <CardProduto key={produto.id_produto} produto={produto} />
            ))
          ) : (
            <p className="text-gray-600">Nenhum produto encontrado.</p>
          )}
        </div>
      </div>
    </div>
  );
}
