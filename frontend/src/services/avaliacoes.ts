import { Avaliacao } from "../types";
import { api } from "./api";

// Buscar avaliações de um produto e formatar o resultado
export async function buscarAvaliacoes(
  produtoId: string,
): Promise<Avaliacao[]> {
  try {
    const response = await api.get<
      {
        id_avaliacao: string;
        nota: number;
        comentario?: string;
        produtoId: string;
        usuarioId: string;
        usuario: { nome_usuario: string };
        criado_em: string;
      }[]
    >(`/avaliacoes/${produtoId}`);

    return response.data.map((avaliacao) => ({
      id_avaliacao: avaliacao.id_avaliacao,
      nota: avaliacao.nota,
      comentario: avaliacao.comentario,
      produtoId: avaliacao.produtoId,
      usuarioId: avaliacao.usuarioId,
      nome_usuario: avaliacao.usuario?.nome_usuario || "Usuário desconhecido", // Garante que sempre tenha um nome
      criado_em: new Date(avaliacao.criado_em), // Converte para Date
    }));
  } catch (error) {
    console.error(`Erro ao buscar avaliações do produto ${produtoId}:`, error);
    throw error;
  }
}

// Criar uma nova avaliação (somente se o usuário estiver logado)
export async function criarAvaliacao(
  avaliacao: Omit<Avaliacao, "id_avaliacao" | "criado_em" | "nome_usuario">,
) {
  try {
    const response = await api.post("/avaliacoes", avaliacao);
    return response.data;
  } catch (error) {
    console.error("Erro ao criar avaliação:", error);
    throw error;
  }
}

// Atualizar uma avaliação (somente do próprio usuário)
export async function atualizarAvaliacao(
  id_avaliacao: string,
  novaAvaliacao: Partial<
    Omit<
      Avaliacao,
      "id_avaliacao" | "produtoId" | "usuarioId" | "nome_usuario" | "criado_em"
    >
  >,
) {
  try {
    const response = await api.patch(
      `/avaliacoes/${id_avaliacao}`,
      novaAvaliacao,
    );
    return response.data;
  } catch (error) {
    console.error(`Erro ao atualizar avaliação ${id_avaliacao}:`, error);
    throw error;
  }
}

// Deletar uma avaliação (somente do próprio usuário)
export async function deletarAvaliacao(
  id_avaliacao: string,
  usuarioId: string,
) {
  try {
    await api.delete(`/avaliacoes/${id_avaliacao}`, { data: { usuarioId } });
  } catch (error) {
    console.error(`Erro ao deletar avaliação ${id_avaliacao}:`, error);
    throw error;
  }
}
