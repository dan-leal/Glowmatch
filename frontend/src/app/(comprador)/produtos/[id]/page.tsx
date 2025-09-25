"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useCarrinhoProvider } from "@/contexts/carrinho";
import { useBuscaProduto } from "@/hooks/useBuscaProduto";
import { ItemCarrinho } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { toast } from "react-toastify";
import Avaliacoes from "../../avaliacao/";
import TestarBatom from "@/components/TestarBatom";

interface DetalhesProdutoProps {
  params: Promise<{ id: string }>;
}

export default function DetalhesProduto({ params }: DetalhesProdutoProps) {
  const router = useRouter();
  const { id } = use(params);
  const { produto } = useBuscaProduto(id);
  const [adicionado, setAdicionado] = useState(false);
  const [quantidade, setQuantidade] = useState(1); // Estado para a quantidade
  const [imagemSelecionada, setImagemSelecionada] = useState(0);


  const { adicionaItemCarrinho } = useCarrinhoProvider();
  const { sessao } = useAutenticacaoProvider();

  //avaliacao

  if (!produto) {
    return null;
  }

  const handleAdicionarAoCarrinho = () => {
    // Verificação do valor de sessao
    if (!sessao) {
      // Caso não tenha sessão, tenta buscar no localStorage
      const storedSessao =
        typeof window !== "undefined" ? localStorage.getItem("sessao") : null;

      if (!storedSessao) {
        toast.error(
          "Você precisa estar logado para adicionar produtos ao carrinho",
        );
        setTimeout(() => router.push("/login"), 1500);
        return;
      }
    }

    const itemCarrinho: ItemCarrinho = {
      ...produto,
      quantidade: Number(quantidade) || 1,
    };

    adicionaItemCarrinho(itemCarrinho);

    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  };

  const handleQuantidadeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = Math.max(1, parseInt(e.target.value) || 1);
    setQuantidade(valor);
  };

  const handleIncrement = () => setQuantidade((prev) => prev + 1);
  const handleDecrement = () => setQuantidade((prev) => Math.max(1, prev - 1));

  const total =
    (Number(produto.preco_desconto) > 0
      ? Number(produto.preco_desconto)
      : Number(produto.preco)) * quantidade;

  const fotos = [
    {
      id: "1",
      titulo: "Produto",
      url: "https://drive.google.com/uc?id=1l3htomJ_gTh9MLeZnvZEr0_ga4a_AKnG",
      produto_id: `${produto.id_produto}`,
    },
  ];

  //avaliar um produto

  return (
    <>
      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 gap-8 rounded-lg bg-white p-6 shadow-md lg:grid-cols-2">
          {/* Seção de imagens */}
          {/* Seção de imagens com troca ao clicar */}
          <div className="flex flex-col items-center">
            {produto?.fotos && produto.fotos.length > 0 && (
              <>
                <Image
                  src={produto.fotos[imagemSelecionada]?.url || fotos[0].url}
                  alt={produto.fotos[imagemSelecionada]?.titulo || fotos[0].titulo}
                  width={600}
                  height={400}
                  className="mb-4 rounded-lg object-contain border border-gray-200"
                  style={{
                    width: "600px",
                    height: "400px",
                  }}
                />

                <div className="mt-2 flex gap-2 overflow-x-auto">
                  {produto.fotos.map((foto, index) => (
                    <Image
                      key={index}
                      src={foto.url}
                      alt={foto.titulo}
                      width={80}
                      height={80}
                      onClick={() => setImagemSelecionada(index)}
                      className={`cursor-pointer rounded-md border object-cover transition-all ${imagemSelecionada === index
                          ? "border-rose-500 ring-2 ring-rose-300"
                          : "border-gray-300 hover:border-rose-400"
                        }`}
                      style={{
                        width: "80px",
                        height: "80px",
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          {/* Seção de detalhes */}
          <div className="flex flex-col">
            <h1 className="mb-2 text-3xl font-bold text-gray-800">
              {produto.nome}
            </h1>
            <div className="mb-4 flex items-center">
              <p className="text-xl">
                <span
                  className={`${produto.preco_desconto &&
                    produto.preco_desconto > 0 &&
                    produto.preco_desconto < produto.preco
                    ? "text-gray-500 line-through"
                    : ""
                    }`}
                >
                  R$ {produto.preco}
                </span>
                {produto.preco_desconto &&
                  produto.preco_desconto > 0 &&
                  produto.preco_desconto < produto.preco && (
                    <span className="ml-4 font-semibold text-rose-400">
                      <br />
                      R$ {produto.preco_desconto}
                    </span>
                  )}
              </p>
            </div>
            {produto.categoria === "LABIOS" && produto.rgb && (
              <div className="mb-4 flex items-center gap-2">
                <svg
                  className="size-10"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="10" fill={produto.rgb} opacity="0.88" />
                </svg>
                <span className="text-sm text-gray-600">
                  Cor do batom: <span className="font-semibold">{produto.rgb}</span>
                </span>
              </div>
            )}

            <p className="text-lg text-gray-700">
              <span className="font-semibold">Categoria:</span>{" "}
              {produto.categoria}
            </p>
            <p className="text-lg text-gray-700">{produto.descricao}</p>

            {/* Controle de Quantidade */}
            <div className="mt-6 rounded-lg bg-gray-50 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="font-semibold">Total:</span>
                  <span className="font-semibold"> R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleDecrement}
                    className="rounded-md bg-gray-300 px-3 py-1 hover:bg-gray-400"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantidade}
                    onChange={handleQuantidadeChange}
                    className="w-16 rounded-md border border-gray-400 text-center"
                  />
                  <button
                    onClick={handleIncrement}
                    className="rounded-md bg-gray-300 px-3 py-1 hover:bg-gray-400"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={handleAdicionarAoCarrinho}
                disabled={adicionado}
                className={`w-full rounded-lg py-3 font-bold shadow-lg transition-all ${adicionado
                  ? "bg-rose-500 text-white hover:bg-rose-400"
                  : "bg-rose-400 text-white hover:bg-rose-500"
                  }`}
              >
                {adicionado
                  ? "Adicionado ao Carrinho"
                  : "Adicionar ao Carrinho"}
              </button>
            </div>
            {/* Rodapé do Produto */}
            <div className="mt-8">
              <p className="text-sm text-gray-500">
                Ref: 3614274150506 | Vendido e entregue por GlowMatch
              </p>
            </div>
          </div>
        </div>
        {/* Botão Teste com IA */}
        {produto.categoria == 'LABIOS' && (
          <TestarBatom produtoId={produto.id_produto} />
        )}

        {/* Informações extras */}
        <div className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-rose-400">
            Descrição do Produto
          </h2>
          <p className="text-gray-600">
            {produto.descricao ||
              "Esse é um produto exclusivo da GlowMatch, especialmente selecionado para você!"}
          </p>
        </div>

        {/* Popup de confirmação */}
        {adicionado && (
          <div className="fixed right-5 bottom-5 rounded-lg bg-green-500 px-6 py-3 text-white shadow-lg transition-transform">
            {quantidade} {quantidade > 1 ? "produtos" : "produto"} adicionado ao
            carrinho com sucesso!
          </div>
        )}

        {/* AVALICACAO*/}

        {/* Avaliações */}
        <div className="mt-12">
          <Avaliacoes produtoId={produto.id_produto} />
        </div>
      </div>
    </>
  );
}
