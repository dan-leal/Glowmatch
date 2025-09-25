"use client";

import CardProduto from "@/components/CardProduto";
import { useListaProdutoVendedor } from "@/hooks/useListaProdutoVendedor";
import { useAutenticacaoProvider } from "../../../contexts/autenticacao";

export default function CentralVendedor() {
  const { sessao } = useAutenticacaoProvider();

  const id_vendedor = sessao?.uid;

  const { produtos, isLoading } = useListaProdutoVendedor(id_vendedor ?? "");

  if (!id_vendedor) {
    return null;
  }

  if (isLoading) {
    return <h5 className="text-center text-gray-500">Carregando...</h5>;
  }

  if (!produtos || Object.keys(produtos).length === 0) {
    return (
      <>
        <main className="container mx-auto p-5">
          <h5 className="text-center text-gray-500">
            Cadastre agora um produto para começar a vender!
          </h5>
        </main>
      </>
    );
  }

  return (
    <>
      <main className="container mx-auto p-5 transition-transform duration-300">
        <h2 className="mb-6 text-2xl font-bold">
          Produtos do Vendedor: {sessao.nome_usuario}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {produtos.map((produto) => (
            <CardProduto key={produto.id_produto} produto={produto} />
          ))}
        </div>

      </main>
    </>
  );
}
