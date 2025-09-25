import { Produto } from "@/types";
import {
  ProdutosMaisVendidos,
  QueryRelatorioEstoque,
  QueryRelatorioVendas,
  RelatorioVendasResposta,
  VendasPorMesResposta,
} from "@/types/vendedor";
import { api } from "./api";

export async function relatorioEstoque(
  queryRelatorioEstoque: QueryRelatorioEstoque,
): Promise<Produto[]> {
  return (
    await api.get("/vendedor/produtos", {
      withCredentials: true,
      params: queryRelatorioEstoque,
    })
  ).data;
}

export async function relatorioVendas(
  queryRelatorioVendas: QueryRelatorioVendas,
): Promise<RelatorioVendasResposta> {
  return (
    await api.get("/vendedor/vendas", {
      withCredentials: true,
      params: queryRelatorioVendas,
    })
  ).data;
}

export async function vendasPorMes(
  vendedorId: string,
): Promise<VendasPorMesResposta> {
  return (
    await api.get(`/vendedor/vendas-por-mes/${vendedorId}`, {
      withCredentials: true,
    })
  ).data;
}

export async function produtosMaisVendidos(
  vendedorId: string,
): Promise<ProdutosMaisVendidos[]> {
  return (
    await api.get(`vendedor/produtos-mais-vendidos/${vendedorId}`, {
      withCredentials: true,
    })
  ).data;
}
