"use client";

import { ProdutoCompleto } from "@/types";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import CardProduto from "../CardProduto";

interface CarrosselProps {
  produtos: ProdutoCompleto[];
  titulo: string;
}

export default function Carrossel({ produtos, titulo }: CarrosselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsPerPage = 4; // QUANTIDADE VISIVEL

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0
        ? Math.max(0, produtos.length - itemsPerPage)
        : prevIndex - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex >= produtos.length - itemsPerPage ? 0 : prevIndex + 1,
    );
  };

  return (
    <div className="mb-12">
      <h2 className="mb-6 text-2xl font-bold">{titulo}</h2>
      <div className="relative">
        {/* Botão Anterior */}
        <button
          onClick={handlePrev}
          className="absolute top-1/2 -left-6 z-10 -translate-y-1/2 transform rounded-full bg-white p-3 text-gray-900 shadow-lg hover:bg-gray-200"
        >
          <FaArrowLeft size={20} />
        </button>

        {/* Carrossel */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-300"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
            }}
          >
            {produtos.map((produto) => (
              <div
                key={produto.id_produto}
                className="min-w-[250px] shrink-0 sm:min-w-[200px] lg:min-w-[250px]"
              >
                <CardProduto produto={produto} />
              </div>
            ))}
          </div>
        </div>

        {/* Botão Próximo */}
        <button
          onClick={handleNext}
          className="absolute top-1/2 -right-6 z-10 -translate-y-1/2 transform rounded-full bg-white p-3 text-gray-900 shadow-lg hover:bg-gray-200"
        >
          <FaArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
