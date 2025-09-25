"use client";

import { finalizarCompra } from "@/services/compra";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

export function useFinalizarCompra() {
  return useMutation({
    mutationFn: finalizarCompra,
    onError: () => toast.error("Ocorreu um erro com a compra"),
  });
}
