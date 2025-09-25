"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { buscarAvaliacoes, criarAvaliacao, deletarAvaliacao } from "../services/avaliacoes";

// Importar sessão

import { useAutenticacaoProvider } from "@/contexts/autenticacao";


import { Avaliacao } from "../types";

// Hook para gerenciar avaliações de um produto
export function useListaAvaliacoes(produtoId: string) {
    const { sessao } = useAutenticacaoProvider();

  const queryClient = useQueryClient();

  // 📌 Buscar avaliações
  const { data: avaliacoes = [], isLoading, isError } = useQuery<Avaliacao[]>({
    queryKey: ["avaliacoes", produtoId],
    queryFn: () => buscarAvaliacoes(produtoId),
    staleTime: 1000 * 60 * 5, // 5 minutos de cache antes de invalidar
  });

  // 📌 Criar avaliação
  const mutacaoCriar = useMutation({
    mutationFn: criarAvaliacao,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avaliacoes", produtoId] }); 
    },
  });

  // 📌 Deletar avaliação
  const mutacaoDeletar = useMutation({
    mutationFn: (id_avaliacao: string) =>
      deletarAvaliacao(id_avaliacao, sessao?.uid || ""),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avaliacoes", produtoId] });
    },
  });
  

  return { avaliacoes, isLoading, isError, mutacaoCriar, mutacaoDeletar };
}
