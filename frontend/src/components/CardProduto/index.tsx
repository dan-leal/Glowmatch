"use client";

import { ProdutoCompleto } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaHeart } from "react-icons/fa";

interface CardProdutoProps {
  produto: ProdutoCompleto;
  mostrarImagem?: boolean;
}

export default function CardProduto({
  produto,
  mostrarImagem = true,
}: CardProdutoProps) {
  const router = useRouter();
  const [favorito, setFavorito] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleFavorito = (e: React.MouseEvent) => {
    e.stopPropagation(); // Evita o redirecionamento ao clicar no coração
    setFavorito(!favorito);
  };

  const handleCardClick = async () => {
    if (produto.estoque) {
      setLoading(true);
      try {
        router.push(`/produtos/${produto.id_produto}`);
      } catch (error) {
        console.error("Erro ao redirecionar: ", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div
      className={`flex min-h-[400px] w-[250px] cursor-pointer flex-col rounded-lg bg-white shadow-md transition hover:shadow-lg ${
        !produto.estoque ? "pointer-events-none opacity-50" : ""
      }`}
      onClick={handleCardClick}
    >
      {/* Imagem do Produto */}
      <div className="relative flex h-[250px] w-full items-center justify-center overflow-hidden bg-white">
        {loading ? (
          <p className="text-gray-500">Carregando...</p>
        ) : (
          mostrarImagem &&
          produto.fotos?.[0]?.url && (
            <Image
              src={produto.fotos[0].url}
              alt={produto.fotos[0].titulo}
              width={250}
              height={250}
              className="max-h-[230px] max-w-full object-contain"
            />
          )
        )}
      </div>

      {/* Informações do Produto */}
      <div className="flex grow flex-col justify-between p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-800">
          {produto.nome}
        </h3>

        {/* Preços */}
        {produto.preco_desconto &&
        produto.preco_desconto > 0 &&
        produto.preco_desconto < produto.preco ? (
          <div className="mt-1 flex flex-col">
            <span className="text-sm text-gray-500 line-through">
              R$ {produto.preco}
            </span>
            <span className="text-lg font-bold text-rose-500">
              R$ {produto.preco_desconto}
            </span>
          </div>
        ) : (
          <span className="mt-1 text-lg font-semibold text-gray-800">
            R$ {produto.preco}
          </span>
        )}
      </div>

      {/* Rodapé do Card */}
      {produto.estoque && (
        <div className="flex items-center justify-between border-t bg-gray-100 px-4 py-2">
          <button
            aria-label="Favoritar produto"
            onClick={toggleFavorito}
            className="flex items-center text-gray-300 hover:text-rose-400"
          >
            <FaHeart className={`text-xl ${favorito ? "text-rose-500" : ""}`} />
          </button>
          <span className="text-sm text-gray-600">
            +{produto.opcoes || 1} opções
          </span>
        </div>
      )}
    </div>
  );
}
