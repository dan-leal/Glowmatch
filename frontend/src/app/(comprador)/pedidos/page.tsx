"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useListaPedidos } from "@/hooks/useListaPedidos";
import { StatusPedido } from "@/types/pedido";
import { useRouter } from "next/navigation";

const PedidoStatus = ({ status }: { status: keyof typeof StatusPedido }) => {
  const estiloBase = "ml-3 w-24 rounded-2xl px-2 py-1 text-center";

  if (status === "CONCLUIDO") {
    return (
      <p className={`${estiloBase} bg-green-400 text-green-950`}>Concluído</p>
    );
  }

  return (
    <p className={`${estiloBase} bg-yellow-400 text-yellow-950`}>Pendente</p>
  );
};

const Historico = () => {
  const router = useRouter();
  const { sessao } = useAutenticacaoProvider();
  const { pedidos, isLoading } = useListaPedidos({
    compradorId: sessao?.uid,
    compraFinalizada: true,
  });

  const handleDetalhesPedido = (pedido_id: string) => {
    router.push(`/pedidos/${pedido_id}`);
  };

  return (
    <main className="flex h-screen w-screen items-start justify-center gap-4 p-5">
      <div className="h-[80vh] w-3/6 flex-col overflow-hidden rounded-2xl bg-white p-8 text-black shadow-lg">
        <p className="text-2xl font-bold">Histórico de Pedidos</p>
        <ul className="mt-5 max-h-[60vh] overflow-auto">
          {!isLoading ? (
            (pedidos?.length ?? 0) > 0 ? (
              pedidos!.map((pedido) => (
                <li
                  key={pedido.id_pedido}
                  className="mr-5 mb-4 flex cursor-pointer items-center justify-between border-b border-gray-200 pb-2"
                  onClick={() => handleDetalhesPedido(pedido.id_pedido)}
                >
                  <p className="flex-1">
                    Valor:{" "}
                    <span className="font-bold">
                      R$ {Number(pedido.valor_total).toFixed(2)}
                    </span>
                  </p>
                  <p className="flex-1 text-right">
                    Comprado em:{" "}
                    {new Date(pedido.criado_em).toLocaleString("pt-BR")}
                  </p>
                  <PedidoStatus status={pedido.status} />
                </li>
              ))
            ) : (
              <h5 className="text-center text-gray-500">
                Nenhum pedido disponível
              </h5>
            )
          ) : (
            <h5 className="text-center text-gray-500">Carregando pedidos...</h5>
          )}
        </ul>
      </div>
    </main>
  );
};

export default Historico;
