"use client";

import { useBuscaPedido } from "@/hooks/useBuscaPedido";
import { StatusPedido } from "@/types/pedido";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { FaCircleCheck, FaClock } from "react-icons/fa6";

const PagamentoConfirmacao = () => {
  const { id: pedido_id } = useParams();
  const { pedido, isPending } = useBuscaPedido(pedido_id as string);
  const router = useRouter();

  const dataPedido = new Date(pedido?.criado_em as string);
  const dataCompra = new Date(pedido?.pagamento.criado_em as string);

  const hora = dataCompra.toLocaleString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  if (isPending) return <p>Carregando...</p>;

  return (
    <main className="mb-5 flex h-screen w-screen items-start justify-center p-5">
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white p-8 text-black shadow-lg">
        {pedido?.status === StatusPedido.CONCLUIDO && (
          <div className="text-center">
            <FaCircleCheck size={60} className="mx-auto text-green-500" />
            <h1 className="mt-4 text-2xl font-bold">Pagamento Confirmado!</h1>
            <p className="mt-2 text-base text-gray-600">
              Obrigado pela sua compra!
            </p>
          </div>
        )}

        {pedido?.status === StatusPedido.PENDENTE && (
          <div className="text-center">
            <FaClock size={60} className="mx-auto text-yellow-500" />
            <h1 className="mt-4 text-2xl font-bold">Pedido Confirmado!</h1>
            <p className="mt-2 text-base text-gray-600">Aguardando Pagamento</p>
          </div>
        )}

        <div className="mt-5 flex justify-center gap-2 text-center">
          <button
            className="rounded-md bg-green-500 px-6 py-3 font-bold text-white transition hover:bg-green-600"
            onClick={() => router.push("/produtos")}
          >
            Continuar comprando
          </button>

          <button
            className="rounded-md bg-rose-400 px-6 py-3 font-bold text-white transition hover:bg-rose-700"
            onClick={() => router.push("/pedidos")}
          >
            Ver meus pedidos
          </button>
        </div>

        <hr className="my-5" />

        <p className="text-xl font-bold">Resumo do Pedido:</p>

        <div className="mt-4">
          <p>
            Valor total:{" "}
            <span className="font-bold">
              R$ {Number(pedido?.valor_total).toFixed(2)}
            </span>
          </p>
          <p>
            Método de pagamento:{" "}
            {pedido?.pagamento.metodo.toLowerCase().replace("_", "")}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Pedido realizado em: {dataPedido.toLocaleDateString("pt-BR")} às{" "}
            {hora}
          </p>
        </div>

        <hr className="my-5" />

        <p className="mt-1 mb-3 text-xl font-bold">Produtos:</p>

        <div className="max-h-[50vh] flex-1 overflow-y-auto pr-2">
          {pedido?.itemPedido.map((item) => (
            <div key={item.produtoId} className="mb-3 flex items-center gap-4">
              <Image
                src={
                  item.produto?.fotos?.length
                    ? item.produto.fotos[0]?.url
                    : "https://drive.google.com/uc?id=1l3htomJ_gTh9MLeZnvZEr0_ga4a_AKnG"
                }
                alt={
                  item.produto?.fotos?.length
                    ? item.produto.fotos[0]?.titulo
                    : "Imagem não disponível"
                }
                height={50}
                width={50}
                className="rounded-lg object-cover"
              />
              <div>
                <p className="text-sm font-semibold">
                  {item.produto?.nome ?? "Produto desconhecido"}
                </p>
                <p className="text-sm text-gray-600">
                  {item.quantidade} X R${" "}
                  {Number(item.preco_unitario).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default PagamentoConfirmacao;
