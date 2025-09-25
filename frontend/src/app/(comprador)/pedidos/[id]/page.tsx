"use client";

import { useBuscaPedido } from "@/hooks/useBuscaPedido";
import { StatusPedido } from "@/types/pedido";
import Image from "next/image";
import { useParams } from "next/navigation";
import { FaCircleCheck, FaClock } from "react-icons/fa6";

const ResumoPagamento = () => {
  const { id: pedido_id } = useParams();
  const { pedido } = useBuscaPedido(pedido_id as string);

  const dataPedido = new Date(pedido?.criado_em as string);
  const dataCompra = new Date(pedido?.pagamento.criado_em as string);

  const hora = dataCompra.toLocaleString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <main className="flex h-screen w-screen items-start justify-center gap-4 p-5">
      <div className="h-[80vh] w-1/2 flex-col rounded-2xl bg-white p-8 text-black shadow-lg">
        <p className="text-2xl font-bold">Detalhes do pedido</p>
        <p className="text-sm text-black">
          Realizado em {dataPedido.toLocaleString()}
        </p>

        {pedido?.status === StatusPedido.CONCLUIDO && (
          <div className="mt-3 flex items-center gap-2">
            <FaCircleCheck size={30} className="text-green-500" />
            Pedido Concluído às {hora}
          </div>
        )}

        {pedido?.status === StatusPedido.PENDENTE && (
          <div className="mt-3 flex items-center gap-2">
            <FaClock size={30} className="text-yellow-500" />
            Aguardando pagamento
          </div>
        )}

        <hr className="mt-5" />

        <p className="mt-1 text-base font-bold">Resumo do Pedido:</p>

        <p>
          Valor total: R${" "}
          <span className="font-bold">
            {Number(pedido?.valor_total).toFixed(2)}
          </span>
        </p>
        <p>
          Método de pagamento:{" "}
          {pedido?.pagamento.metodo.toLowerCase().replace("_", "")}
        </p>

        <hr className="mt-5" />

        <p className="mt-1 mb-3 text-base font-bold">Produtos:</p>

        <div className="max-h-[30vh] overflow-auto pr-2">
          {pedido?.itemPedido.map((item) => {
            if (!item.produto) return null; // Se produto for undefined, não renderiza o item

            return (
              <div
                key={item.produtoId}
                className="mb-3 flex items-center gap-4"
              >
                <Image
                  src={
                    item.produto.fotos?.length
                      ? item.produto.fotos[0]?.url
                      : "https://drive.google.com/uc?id=1l3htomJ_gTh9MLeZnvZEr0_ga4a_AKnG"
                  }
                  alt={
                    item.produto.fotos?.length
                      ? item.produto.fotos[0]?.titulo
                      : "Imagem Placeholder"
                  }
                  height={50}
                  width={50}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">
                    {item.produto.nome ?? "Produto desconhecido"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {item.quantidade} X R${" "}
                    {Number(item.preco_unitario).toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default ResumoPagamento;
