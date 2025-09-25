"use client";

import ItemCarrinho from "@/components/ItemCarrinho";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { useCarrinhoProvider } from "../../../contexts/carrinho";

export default function Carrinho() {
  const router = useRouter();
  const { carrinho, valorTotal } = useCarrinhoProvider();

  const handleRealizarCompra = () => {
    if (carrinho.length === 0) return;

    router.push("/pagamento");
  };

  return (
    <div className="container mx-auto p-5">
      {carrinho.length > 0 ? (
        <>
          <table className="mt-4 w-full table-fixed border-collapse overflow-hidden rounded-lg border border-white bg-white shadow-lg">
            <thead>
              <tr>
                <th className="w-[65%] p-4 pl-8 text-left">Produto</th>
                <th className="w-[10%] p-4 text-center">Preço</th>
                <th className="w-[10%] p-4 text-center">Quantidade</th>
                <th className="w-[10%] p-4 text-center">Subtotal</th>
                <th className="w-[5%] p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {carrinho.map((item) => (
                <ItemCarrinho key={item.id_produto} produto={item} />
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">
            <p className="text-lg text-black">
              Total:{" "}
              <span className="font-bold">R$ {valorTotal().toFixed(2)}</span>
            </p>
            <button
              className="mt-4 cursor-pointer rounded-lg bg-rose-500 px-6 py-3 font-bold text-white hover:bg-rose-600"
              onClick={handleRealizarCompra}
            >
              Realizar Compra
            </button>
          </div>
        </>
      ) : (
        <div className="mt-4 flex w-full flex-col items-center rounded-lg border border-white bg-white p-4 text-left">
          <HiOutlineShoppingCart size={50} className="text-gray-800" />
          <p className="mb-3 text-2xl font-bold text-gray-800">
            Seu Carrinho está vazio
          </p>

          <Link href="/produtos">
            <button className="mt-4 mb-4 min-w-80 rounded-lg bg-rose-400 py-3 font-bold shadow-lg transition-all hover:bg-rose-500">
              Ver produtos
            </button>
          </Link>
        </div>
      )}

      {/* Modal de Confirmação */}
      {/* {showConfirmModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="rounded-lg bg-white p-6 text-center shadow-lg">
            <h2 className="mb-4 text-lg font-bold text-gray-700">
              Confirmar Compra
            </h2>
            <p className="text-gray-600">
              Deseja realmente finalizar a compra?
            </p>
            <div className="mt-4 flex justify-center space-x-4">
              <button
                className="rounded-sm bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                onClick={handleConfirmarCompra}
                disabled={isPending}
              >
                {isPending ? "Finalizando..." : "Confirmar"}
              </button>
              <button
                className="rounded-sm bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
                onClick={() => setShowConfirmModal(false)}
              >
                Cancelar
              </button>
            </div>
            {isError && (
              <p className="mt-2 text-error">Erro ao finalizar compra.</p>
            )}
          </div>
        </div>
      )} */}
    </div>
  );
}
