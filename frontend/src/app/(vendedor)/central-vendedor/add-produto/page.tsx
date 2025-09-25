"use client";

import AddProdForm from "@/components/forms/AddProdForm";
import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useAdicionarProduto } from "@/hooks/useAdicionarProduto";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { ProdutoFormData } from "@/types";


export default function AddProduto() {
  const { sessao } = useAutenticacaoProvider();
  const { mutate: adicionarProduto, isPending } = useAdicionarProduto();
  const router = useRouter();

  const categorias = [
    "ROSTO",
    "LABIOS",
    "OLHOS",
    "SOBRANCELHAS",
    "ACESSORIOS",
    "LANCAMENTOS",
    "PROMOCOES",
  ];
  const subcategorias = [
    "BATOM_LIQUIDO",
    "MASCARA_CILIOS",
    "BASE_LIQUIDA",
    "HIDRATANTE_FACIAL",
    "KIT_MAQUIAGEM",
  ];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }, //  pegando errors aqui
  } = useForm<ProdutoFormData>();

  const fotos = watch("fotos") || [];

  const [produtoCadastrado, setProdutoCadastrado] =
    useState<ProdutoFormData | null>(null);

  const onSubmit = (data: ProdutoFormData) => {
    if (!sessao?.uid) {
      toast.error("Usuário não autenticado! Faça login para cadastrar um produto.");
      return;
    }

    adicionarProduto(
      {
        vendedorId: sessao.uid,
        ...data,
      },
      {
        onSuccess: (produto) => {
          toast.success(`Produto "${produto.nome}" cadastrado com sucesso!`);
          setProdutoCadastrado(produto);
          reset();

          setTimeout(() => {
            router.push("/central-vendedor");
          }, 2000);
        },
        onError: (error) => {
          console.error("Erro ao cadastrar produto:", error);
          toast.error("Erro ao cadastrar produto. Tente novamente!");
        },
      }
    );
  };

  return (
    <>
      <AddProdForm
        register={register}
        handleSubmit={handleSubmit(onSubmit)}
        setValue={setValue}
        watch={watch}
        fotos={fotos}
        categorias={categorias}
        subcategorias={subcategorias}
        isSubmitting={isPending}
        onCancel={() => router.push("/central-vendedor")}
        errors={errors} //  passando errors aqui
      />

      {produtoCadastrado && (
        <div className="bg-opacity-50 fixed inset-0 flex items-center justify-center bg-black">
          <div className="rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-2xl font-bold text-rose-400">
              Produto Cadastrado!
            </h2>
            <p>
              <strong>{produtoCadastrado.nome}</strong>
            </p>
            <p>Preço: R$ {produtoCadastrado.preco}</p>
            <p>Estoque: {produtoCadastrado.estoque}</p>
            <p>Imagens: {produtoCadastrado.fotos.length} anexadas</p>
            <button
              onClick={() => router.push("/central-vendedor")}
              className="mt-4 rounded-sm bg-rose-400 px-4 py-2 text-white hover:bg-rose-600"
            >
              Voltar para Central do Vendedor
            </button>
          </div>
        </div>
      )}
    </>
  );
}
