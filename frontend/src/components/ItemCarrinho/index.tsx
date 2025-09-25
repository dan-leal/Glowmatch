"use client";

import { useCarrinhoProvider } from "@/contexts/carrinho";
import { ItemCarrinho as ItemCarrinhoType } from "@/types";
import Image from "next/image";
import { useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";

interface ItemCarrinhoProps {
  produto: ItemCarrinhoType;
}

export default function ItemCarrinho({ produto }: ItemCarrinhoProps) {
  const [quantidade, setQuantidade] = useState(produto.quantidade || 1);
  const { removeItemCarrinho, atualizaQuantidade } = useCarrinhoProvider();

  const precoUnitario =
    produto.preco_desconto > 0
      ? Number(produto.preco_desconto)
      : Number(produto.preco);

  const subtotal = precoUnitario * quantidade;

  return (
    <tr>
      <td className="flex items-center space-x-4 p-4">
        <Image
          className="rounded-sm border border-rose-200"
          src={
            produto.fotos?.length > 0
              ? produto.fotos[0].url
              : "/placeholder.png"
          }
          alt={
            produto.fotos?.length > 0
              ? produto.fotos[0].titulo
              : "Imagem não disponível"
          }
          width={50}
          height={50}
          style={{ backgroundColor: "white" }}
        />
        <div className="max-w-xl overflow-hidden">
          <span className="block truncate font-medium" title={produto.nome}>
            {produto.nome}
          </span>
          <small
            className="block truncate text-gray-500"
            title={produto.descricao}
          >
            {produto.descricao}
          </small>
        </div>
      </td>

      <td className="text-center">R$ {precoUnitario.toFixed(2)}</td>

      <td className="text-center">
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => {
              const novaQuantidade = Math.max(quantidade - 1, 1);
              atualizaQuantidade(produto.id_produto, novaQuantidade);
              setQuantidade(novaQuantidade);
            }}
            className="cursor-pointer items-center rounded-md px-3 py-1 text-2xl"
          >
            -
          </button>
          <p className="w-16 rounded-lg border border-gray-300 text-center whitespace-nowrap">
            {quantidade}
          </p>
          <button
            onClick={() => {
              const novaQuantidade = quantidade + 1;
              atualizaQuantidade(produto.id_produto, novaQuantidade);
              setQuantidade(novaQuantidade);
            }}
            className="cursor-pointer rounded-md px-3 py-1 text-2xl"
          >
            +
          </button>
        </div>
      </td>

      <td className="text-center font-bold">R$ {subtotal.toFixed(2)}</td>

      <td className="text-center align-middle">
        <div className="flex h-full items-center justify-center">
          <button
            onClick={() => removeItemCarrinho(produto.id_produto)}
            className="cursor-pointer items-center rounded-lg text-center text-xl text-rose-400 hover:bg-red-100"
          >
            <AiOutlineDelete />
          </button>
        </div>
      </td>
    </tr>
  );
}
