"use client";

import { buscaEndereco } from "@/services/cep";
import { useQuery } from "@tanstack/react-query";

export function useBuscaEndereco(cep: string) {
  return useQuery({
    queryKey: ["endereco_via_cep", cep],
    queryFn: () => buscaEndereco(cep),
    enabled: cep.length === 8,
    retry: false,
  });
}
