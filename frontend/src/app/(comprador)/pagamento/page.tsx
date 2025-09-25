"use client";

import CartaoCreditoForm from "@/components/CartaoCreditoForm";
import DadosPessoaisForm from "@/components/DadosPessoaisForm";
import EnderecoForm from "@/components/EnderecoForm";
import InfoBoleto from "@/components/InfoBoleto";
import InfoPix from "@/components/InfoPix/infoPix";
import ItemResumoPedido from "@/components/ItemResumoPedido/itemResumoPedido";
import ModalPagamento from "@/components/ModalPagamento";
import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useFinalizarCompra } from "@/hooks/useFinalizarCompra";
import { CompraSchema, CompraTipo } from "@/schemas/compra";
import { CompraCheckout, MetodoPagamento } from "@/types/compra";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaCreditCard, FaUser } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";
import { useCarrinhoProvider } from "../../../contexts/carrinho";

const Pagamento = () => {
  const router = useRouter();

  const [mostrarModal, setMostrarModal] = useState<boolean>(false);
  const [metodoPagamento, setMetodoPagamento] = useState<MetodoPagamento>(
    MetodoPagamento.PIX,
  );
  const { carrinho, valorTotal, retornaItensPedido } = useCarrinhoProvider();
  const { sessao } = useAutenticacaoProvider();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CompraTipo>({
    resolver: zodResolver(CompraSchema),
  });
  const { mutate: finalizaCompra, isPending, data } = useFinalizarCompra();
  const [infoPagamento, setInfoPagamento] = useState<React.ReactNode>(
    <InfoPix />,
  );

  const handleFinalizarCompra = (data: CompraTipo) => {
    let checkoutDados: CompraCheckout = {
      metodoPagamento,
      itensPedido: retornaItensPedido(),
      valor_total: valorTotal(),
      compradorId: sessao?.uid as string,
      parcelas: Number(data.parcelas ?? 1),

      pagador: {
        nome: data.nome,
        sobrenome: data.sobrenome,
        email: data.email,

        identificacao: {
          tipo: "CPF" as const,
          numero: "19119119100", //data.cpf,
        },

        endereco: {
          CEP: "06233-200", //data.cep
          rua: "Av. das Nações Unidas", //data.rua
          numero_casa: "3003", //data.numeroCasa
          bairro: "Bonfim", //data.bairro
          cidade: "Osasco", //data.cidade
          estado: "SP", //data.estado
        },
      },
    };

    if (metodoPagamento === MetodoPagamento.MASTER) {
      checkoutDados = {
        ...checkoutDados,
        cartao: {
          numero: "5031433215406351", //data.numeroCartao as string,
          codigo: "123", //data.codigo as string,
          mesExpiracao: "11", //data.mes as string,
          anoExpiracao: "2030", //data.ano as string,
        },
      };
    }

    finalizaCompra(checkoutDados);
    setMostrarModal(true);
  };

  return (
    <main className="flex h-full w-full items-start justify-center gap-4 p-5">
      <ModalPagamento
        fatura={data?.fatura}
        isPending={isPending}
        mostrarModal={mostrarModal}
        setMostrarModal={setMostrarModal}
      />
      <div className="flex w-full max-w-4xl gap-5">
        <div className="flex flex-1 flex-col gap-2">
          <div className="min-h-64 flex-col rounded-2xl border-2 bg-white p-8 shadow-lg">
            <div>
              <span className="flex items-center gap-2">
                <FaUser size={20} />
                <p className="text-2xl font-bold">Dados Pessoais</p>
              </span>
              <DadosPessoaisForm
                register={register}
                setValue={setValue}
                errors={errors}
              />
            </div>

            <hr className="my-5" />

            <div>
              <span className="flex items-center gap-2">
                <FaHouse size={20} />
                <p className="text-2xl font-bold">Endereço</p>
              </span>
              <EnderecoForm
                register={register}
                setValue={setValue}
                errors={errors}
              />
            </div>

            <hr className="my-5" />

            <div>
              <span className="flex items-center gap-2">
                <FaCreditCard size={20} />
                <p className="text-2xl font-bold">Pagamento</p>
              </span>
              <div className="mt-3 flex justify-between gap-2 px-1">
                <div className="flex flex-col">
                  <button
                    className="w-full cursor-pointer p-2 text-left text-sm text-black hover:bg-rose-400"
                    onClick={() => {
                      setInfoPagamento(<InfoPix />);
                      setMetodoPagamento(() => MetodoPagamento.PIX);
                      reset({
                        numeroCartao: undefined,
                        parcelas: "1",
                        mes: undefined,
                        ano: undefined,
                        codigo: undefined,
                      });
                    }}
                  >
                    Pix
                  </button>
                  <button
                    className="w-full cursor-pointer p-2 text-left text-sm text-black hover:bg-rose-400"
                    onClick={() => {
                      setInfoPagamento(<InfoBoleto />);
                      setMetodoPagamento(() => MetodoPagamento.BOLETO);
                      reset({
                        numeroCartao: undefined,
                        parcelas: "1",
                        mes: undefined,
                        ano: undefined,
                        codigo: undefined,
                      });
                    }}
                  >
                    Boleto
                  </button>
                  <button
                    className="w-full cursor-pointer p-2 text-left text-sm text-black hover:bg-rose-400"
                    onClick={() => {
                      setInfoPagamento(
                        <CartaoCreditoForm
                          valorTotal={valorTotal()}
                          register={register}
                          errors={errors}
                        />,
                      );
                      setMetodoPagamento(MetodoPagamento.MASTER);
                    }}
                  >
                    Cartão de crédito
                  </button>
                </div>
                <div className="flex h-full w-full flex-col content-center justify-center px-1 text-black">
                  {infoPagamento}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-80 flex-col self-start rounded-2xl border-2 bg-white p-8 shadow-lg">
          <p className="text-xl font-bold">Resumo do Pedido</p>

          <div className="flex flex-col p-2 text-black">
            {carrinho.map((item) => (
              <ItemResumoPedido item={item} key={item.id_produto} />
            ))}

            <hr />

            <p className="mt-5 flex justify-between text-lg text-black">
              Total:{" "}
              <span className="font-bold">R$ {valorTotal().toFixed(2)}</span>
            </p>

            <button
              className="mt-4 w-full cursor-pointer rounded-lg bg-rose-500 px-6 py-3 text-white hover:bg-rose-600"
              onClick={handleSubmit(handleFinalizarCompra)}
            >
              Finalizar Compra
            </button>

            <button
              onClick={() => router.push("/carrinho")}
              className="mx-auto mt-4 cursor-pointer text-center text-rose-400"
            >
              Voltar para o carrinho
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Pagamento;
