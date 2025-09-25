/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useListaAvaliacoes } from "@/hooks/useListaAvaliacoes";
import { Avaliacao } from "@/types";
import { useMemo, useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { toast } from "react-toastify";

interface AvaliacoesProps {
  produtoId: string;
}

export default function Avaliacoes({ produtoId }: AvaliacoesProps) {
  const { avaliacoes, isLoading, mutacaoCriar, mutacaoDeletar } =
    useListaAvaliacoes(produtoId);
  const { sessao } = useAutenticacaoProvider();
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  // 📌 Calculando média das avaliações
  const media = useMemo(() => {
    if (!avaliacoes || avaliacoes.length === 0) return 0;
    const total = avaliacoes.reduce((sum, a) => sum + a.nota, 0);
    return (total / avaliacoes.length).toFixed(1);
  }, [avaliacoes]);

  // 📌 Calculando distribuição de estrelas
  const distribuicao = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    if (avaliacoes) {
      avaliacoes.forEach((a) => counts[a.nota - 1]++);
    }
    const total = avaliacoes?.length || 1;
    return counts.map((qtd) => ((qtd / total) * 100).toFixed(0));
  }, [avaliacoes]);

  const handleCriarAvaliacao = async () => {
    if (!sessao) {
      toast.error("Você precisa estar logado para avaliar.");
      return;
    }

    try {
      await mutacaoCriar.mutateAsync({
        produtoId,
        nota,
        comentario,
        usuarioId: sessao.uid,
      });
      toast.success("Avaliação enviada!");
      setModalOpen(false);
      setComentario("");
      setNota(5);
    } catch (error) {
      toast.error("Erro ao enviar avaliação.");
    }
  };

  return (
    <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
      {/* 📌 Botão para Adicionar Avaliação (Agora acima das avaliações) */}
      {sessao ? (
        <div className="mb-4 text-center">
          <button
            onClick={() => setModalOpen(true)}
            className="rounded-lg border border-rose-400 px-5 py-2 font-semibold text-rose-400 shadow-md transition-all hover:bg-rose-100"
          >
            Escrever uma avaliação
          </button>
        </div>
      ) : (
        <div className="mb-4 text-center">
          <p className="text-sm text-gray-500 italic">
            Faça login para escrever uma avaliação.
          </p>
        </div>
      )}

      {/* 📌 Média das Avaliações */}
      <h2 className="text-2xl font-bold text-rose-400">
        Avaliações dos Clientes
      </h2>
      <div className="mt-2 flex items-center text-rose-400">
        {[...Array(5)].map((_, i) =>
          i < Math.round(Number(media)) ? (
            <AiFillStar key={i} className="text-lg" />
          ) : (
            <AiOutlineStar key={i} className="text-lg" />
          ),
        )}
        <span className="ml-2 text-gray-600">
          Baseado em {avaliacoes?.length || 0} avaliações
        </span>
      </div>

      {/* 📌 Distribuição das Notas */}
      <div className="mt-4 space-y-1">
        {[5, 4, 3, 2, 1].map((num, index) => (
          <div key={num} className="flex items-center space-x-2">
            <span className="text-gray-800">{num} ★</span>
            <div className="h-2 flex-1 rounded-full bg-gray-200">
              <div
                className="h-2 rounded-full bg-rose-400"
                style={{ width: `${distribuicao[num - 1]}%` }}
              ></div>
            </div>
            <span className="text-gray-600">{distribuicao[num - 1]}%</span>
          </div>
        ))}
      </div>

      {/* 📌 Lista de Avaliações */}
      <div className="mt-6 space-y-6">
        {isLoading ? (
          <p className="text-gray-600">Carregando avaliações...</p>
        ) : avaliacoes?.length > 0 ? (
          avaliacoes.map((avaliacao: Avaliacao) => (
            <div key={avaliacao.id_avaliacao} className="border-b pb-4">
              <p className="font-semibold text-gray-800">
                {avaliacao.nome_usuario}
              </p>

              <div className="flex items-center text-rose-400">
                {[...Array(5)].map((_, i) =>
                  i < avaliacao.nota ? (
                    <AiFillStar key={i} className="text-lg" />
                  ) : (
                    <AiOutlineStar key={i} className="text-lg" />
                  ),
                )}
              </div>
              <p className="text-gray-600 italic">
                {avaliacao.comentario || "Sem comentário"}
              </p>

              {/* 📌 Botão de deletar avaliação (Apenas para o dono) */}
              {sessao?.uid === avaliacao.usuarioId && (
                <button
                  onClick={() => mutacaoDeletar.mutate(avaliacao.id_avaliacao)}
                  className="mt-2 text-sm text-rose-400 hover:underline"
                >
                  Excluir
                </button>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500">
            Ainda não há avaliações para este produto.
          </p>
        )}
      </div>

      {/*  Modal de Adicionar Avaliação */}
      {modalOpen && (
        <div className="bg-opacity-50 fixed inset-0 flex items-center justify-center bg-black">
          <div className="w-96 rounded-lg bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-center text-xl font-bold text-gray-800">
              Compartilhe sua opinião
            </h3>

            <label className="block font-semibold text-gray-700">Nota:</label>
            <select
              value={nota}
              onChange={(e) => setNota(Number(e.target.value))}
              className="mt-1 w-full rounded border p-2"
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>
                  {num} Estrela{num > 1 && "s"}
                </option>
              ))}
            </select>

            <label className="mt-4 block font-semibold text-gray-700">
              Comentário:
            </label>
            <textarea
              className="mt-1 w-full resize-none rounded border p-2"
              placeholder="Escreva sua avaliação..."
              rows={3}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
            />

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-gray-400 px-4 py-2 hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button
                onClick={handleCriarAvaliacao}
                className="rounded-lg bg-rose-400 px-4 py-2 text-white hover:bg-rose-600"
              >
                Enviar Avaliação
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
