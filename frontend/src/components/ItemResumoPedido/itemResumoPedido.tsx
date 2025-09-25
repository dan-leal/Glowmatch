"use client";

import { ItemCarrinho } from "@/types";
import Image from "next/image";

interface ItemResumoPedidoProps {
  item: ItemCarrinho;
}

const ItemResumoPedido = ({ item }: ItemResumoPedidoProps) => {
  return (
    <div key={item.id_produto} className="mb-2 flex items-center gap-2">
      <Image
        className="rounded-sm border border-rose-200"
        src={item.fotos?.length > 0 ? item.fotos[0].url : "/placeholder.png"}
        alt={
          item.fotos?.length > 0
            ? item.fotos[0].titulo
            : "Imagem não disponível"
        }
        width={50}
        height={50}
        style={{ backgroundColor: "white" }}
      />

      <div>
        <span className="block font-medium">
          {item.nome.length <= 50
            ? item.nome
            : item.nome.substring(0, 50) + "..."}
        </span>

        <span>
          {item.quantidade} X R$ {Number(item.preco).toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default ItemResumoPedido;
