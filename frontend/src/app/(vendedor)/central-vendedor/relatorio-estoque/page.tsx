"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useRelatorioEstoque } from "@/hooks/useRelatorioEstoque";
import { QueryRelatorioEstoque } from "@/types/vendedor";
import { useEffect, useState } from "react";

const RelatorioEstoque = () => {
  const { sessao } = useAutenticacaoProvider();

  const [query, setQuery] = useState<QueryRelatorioEstoque>({
    vendedorId: (sessao?.uid as string) ?? undefined,
    ordem: "desc",
  });

  useEffect(() => {
    if (sessao?.uid) setQuery((prev) => ({ ...prev, vendedorId: sessao.uid }));
  }, [sessao?.uid]);

  const { produtos, isPending, refetch } = useRelatorioEstoque(query);

  const handleOrdenarPorEstoque = (ordem: "asc" | "desc") => {
    setQuery({ vendedorId: sessao?.uid as string, ordem });
    refetch();
  };

  const handleEstoqueMinimo = () => {
    setQuery({ vendedorId: sessao?.uid as string, estoqueMenorQue: 6 });
    refetch();
  };

  if (isPending) return <p className="text-4xl text-black">Carregando...</p>;

  return (
    <main className="flex h-screen w-screen flex-col items-center gap-4 p-5 text-black">
      <table className="table w-3/4 table-auto">
        <thead>
          <tr className="text-left">
            <th>Nome</th>
            <th>Preço Unitário</th>
            <th>Estoque</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr
              key={produto.id_produto}
              className={produto.estoque <= 5 ? "text-red-600" : ""}
            >
              <td>{produto.nome}</td>
              <td>R$ {produto.preco}</td>
              <td>{produto.estoque}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-2">
        <button
          className="w-auto cursor-pointer rounded-md border border-rose-200 bg-white px-5 py-3 text-center font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50 focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:outline-none"
          onClick={() => handleOrdenarPorEstoque("desc")}
        >
          desc
        </button>
        <button
          className="w-auto cursor-pointer rounded-md border border-rose-200 bg-white px-5 py-3 text-center font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50 focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:outline-none"
          onClick={() => handleOrdenarPorEstoque("asc")}
        >
          asc
        </button>
        <button
          className="w-auto cursor-pointer rounded-md border border-rose-200 bg-white px-5 py-3 text-center font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50 focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:outline-none"
          onClick={() => handleEstoqueMinimo()}
        >
          Estoque mínimo
        </button>
      </div>
    </main>
  );
};

export default RelatorioEstoque;
