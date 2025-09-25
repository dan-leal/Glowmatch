"use client";

import { useListaProdutos } from "@/hooks/useListaProdutos";
import Carrossel from "../../components/Carrossel";

export default function ListagemProdutos() {
  const { produtos, isLoading } = useListaProdutos();

  if (isLoading)
    return <h5 className="text-center text-gray-500">Carregando...</h5>;

  if (!produtos || Object.keys(produtos).length === 0) {
    return (
      <h5 className="text-center text-gray-500">Nenhum produto disponível</h5>
    );
  }

  return (
    <div className="container-fluid z-10 mx-auto">
      {Object.entries(produtos).map(
        ([categoria, produtosDaCategoria]) =>
          produtosDaCategoria.length > 0 && (
            <Carrossel
              key={categoria}
              produtos={produtosDaCategoria}
              titulo={categoria}
            />
          ),
      )}
    </div>
  );
}
