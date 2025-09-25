"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { buscarAvaliacoes, criarAvaliacao} from "../services/avaliacoes";
import { Avaliacao } from "../types/";

// Hook para buscar avaliações de um produto
export function useAvaliacoes(produtoId: string) {
    const { data, isLoading, isError } = useQuery<Avaliacao[]>({
      queryKey: ["avaliacoes", produtoId],
      queryFn: () => buscarAvaliacoes(produtoId),
    });
  
    return { avaliacoes: data ?? [], isLoading, isError }; // Retorna [] se `data` for undefined
  }

// Hook para criar uma avaliação
export function useCriarAvaliacao() {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: criarAvaliacao,
      onSuccess: (_, { produtoId }) => {
        queryClient.invalidateQueries({ queryKey: ["avaliacoes", produtoId] });
        queryClient.invalidateQueries({ queryKey: ["produto", produtoId] }); 
      },
    });
  }
