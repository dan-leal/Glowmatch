import { ProdutoCompleto } from "../types";
import { api } from "./api";
import { NovoProduto } from "@/types";


export async function listaProdutos(): Promise<
  Record<string, ProdutoCompleto[]>
> {
  try {
    const response = await api.get("/produtos");
    const produtosArray: ProdutoCompleto[] = response.data;

    const produtosPorCategoria = produtosArray.reduce<
      Record<string, ProdutoCompleto[]>
    >((acc, produto) => {
      const categoria = produto.categoria || "Outros";
      if (!acc[categoria]) {
        acc[categoria] = [];
      }
      acc[categoria].push(produto);
      return acc;
    }, {});

    return produtosPorCategoria;
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
    return {}; // Retorna um objeto vazio para evitar erro no reduce
  }
}

//  Função específica para listar apenas os produtos de Boca (LABIOS)
export async function listaBoca(): Promise<ProdutoCompleto[]> {
  try {
    const response = await api.get("produtos");

    // Retorna apenas os produtos da categoria "LABIOS", ou um array vazio se não existir
    return response.data.LABIOS ?? [];
  } catch (error) {
    console.error("Erro ao buscar produtos de Boca:", error);
    return [];
  }
}

export async function buscaProduto(
  id: string,
): Promise<ProdutoCompleto | null> {
  try {
    const response = await api.get(`/produtos/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Erro ao buscar produto com ID ${id}:`, error);
    return null;
  }
}

export async function listaProdutoByIdVendedor(
  id_vendedor: string,
): Promise<ProdutoCompleto[]> {
  try {
    const response = await api.get(`/produtos/vendedor/${id_vendedor}`);

    return response.data; // Retorna os produtos completos
  } catch (error) {
    console.error(
      `Erro ao buscar produtos do vendedor com ID ${id_vendedor}:`,
      error,
    );
    return []; // Evita erro de tipagem ao retornar array vazio
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function addProduto(produto: NovoProduto): Promise<any> {
  try {
    const formData = new FormData();

    // Adiciona campos obrigatórios
    const campos = [
      "vendedorId",
      "nome",
      "descricao",
      "preco",
      "estoque",
      "categoria",
      "subcategoria",
    ];

    campos.forEach((campo) => {
      const valor = produto[campo as keyof NovoProduto];
      if (valor !== undefined) formData.append(campo, valor.toString());
    });

    // Adiciona campos opcionais
    if (produto.preco_desconto) {
      formData.append("preco_desconto", produto.preco_desconto.toString());
    }

    if (produto.mst) formData.append("mst", produto.mst.toString());
    if (produto.subtom) formData.append("subtom", produto.subtom);
    if (produto.rgb) formData.append("rgb", produto.rgb);

    // Adiciona flags (booleanos)
    formData.append("masculino", "true");
    formData.append("barba", "true");

    // Adiciona imagens
    produto.fotos?.forEach((foto, index) => {
      console.log(`📸 Adicionando imagem ${index + 1}:`, foto.name);
      formData.append("fotos", foto);
    });

    const response = await api.post("/produtos", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Service - Erro ao adicionar produto:", error);
    throw error;
  }
}

export async function atualizarProdutoApi(produto: Partial<ProdutoCompleto>) {
  try {
    const response = await api.patch(`/produtos/${produto.id_produto}`, {
      ...(produto.estoque != undefined && { estoque: produto.estoque }),
      ...(produto.preco != undefined && { preco: produto.preco }),
      preco_desconto: produto.preco_desconto ?? null,
      rgb: produto.rgb ?? null,
      subtom: produto.subtom ?? null,
      mst: produto.mst ?? null,
      ...(produto.ativo !== undefined && { ativo: produto.ativo }),
      ...(produto.fotos && produto.fotos.length > 0 && {
        fotos: produto.fotos.map((foto) => ({
          titulo: foto.titulo,
          url: foto.url,
        })),
      }),
    });
    
    console.log("responde data atualizacao", response.data);

    return response.data;
  } catch (error) {
    console.error(`Erro ao atualizar produto ${produto.id_produto}:`, error);
    throw error;
  }
}
