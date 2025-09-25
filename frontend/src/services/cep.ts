import { BuscaCepResposta } from "@/types/cep";
import { api } from "./api";

export async function buscaEndereco(cep: string): Promise<BuscaCepResposta> {
  return (await api.get(`/cep/${cep}`, { withCredentials: true })).data;
}
