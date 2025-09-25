"use client";

import { useQuery } from "@tanstack/react-query";
import { buscaProduto } from "../services/produtos";

export function useBuscaProduto(id: string) {
  const {
    data: produto,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["produto", id],
    queryFn: () => buscaProduto(id),
  });

  return { produto, isLoading, isError };
}
