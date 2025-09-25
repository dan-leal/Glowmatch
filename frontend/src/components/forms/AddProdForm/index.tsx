"use client";

import Image from "next/image";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
  FieldErrors,
} from "react-hook-form";
import Input from "../../Input";
import Textarea from "../../Textarea";
import { toast } from "react-toastify";
import { ProdutoFormData } from "@/types";

interface AddProdFormProps {
  register: UseFormRegister<ProdutoFormData>;
  handleSubmit: (e: React.FormEvent) => void;
  setValue: UseFormSetValue<ProdutoFormData>;
  watch: UseFormWatch<ProdutoFormData>;
  fotos: File[];
  categorias: string[];
  subcategorias: string[];
  isSubmitting?: boolean;
  onCancel: () => void;
  errors: FieldErrors<ProdutoFormData>;
}

export default function AddProdForm({
  register,
  handleSubmit,
  setValue,
  watch,
  fotos,
  categorias,
  subcategorias,
  isSubmitting,
  onCancel,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  errors,
}: AddProdFormProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (fotos.length + acceptedFiles.length > 3) {
        toast.error("Você pode adicionar no máximo 3 imagens!", {
          position: "top-center",
          style: {
            backgroundColor: "#fecdd3",
            color: "black",
            fontWeight: "bold",
          },
        });
        return;
      }
      setValue("fotos", [...fotos, ...acceptedFiles]);
    },
    [setValue, fotos]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: true,
  });

  const categoria = watch("categoria");
  const preco = watch("preco");
  const rgb = watch("rgb");

  const removeImage = (index: number) => {
    setValue("fotos", fotos.filter((_, i) => i !== index));
  };

  const formatPreco = (value: string) => {
    return value.replace(',', '.');
  };


  return (
    <main className="flex items-start justify-center p-5">
      <div className="relative w-[30%] flex-col rounded-2xl bg-white p-8 shadow-lg">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          Cancelar Cadastro
        </button>

        <h1 className="text-2xl font-bold">Adicionar Produto</h1>
        <form
          className="mt-8 flex flex-col space-y-4"
          onSubmit={(e) => {
            const preco_desconto = watch("preco_desconto") ?? 0;

            if (preco_desconto > preco) {
              e.preventDefault();
              toast.error("O preço de desconto não pode ser maior que o preço original!", {
                position: "top-center",
                style: {
                  backgroundColor: "#fecdd3",
                  color: "black",
                  fontWeight: "bold",
                },
              });
              return;
            }

            if (fotos.length === 0) {
              e.preventDefault();
              toast.error("Você precisa adicionar pelo menos uma imagem!", {
                position: "top-center",
                style: {
                  backgroundColor: "#fecdd3",
                  color: "black",
                  fontWeight: "bold",
                },
              });
              return;
            }

            if (categoria === "LABIOS" && rgb && !/^#[0-9A-Fa-f]{6}$/.test(rgb)) {
              e.preventDefault();
              toast.error("A cor RGB deve estar no formato #rrggbb!", {
                position: "top-center",
                style: {
                  backgroundColor: "#fecdd3",
                  color: "black",
                  fontWeight: "bold",
                },
              });
              return;
            }

            // Limpa campos de acordo com a categoria
            if (categoria === "LABIOS") {
              setValue("mst", undefined);
              setValue("subtom", undefined);
            } else if (categoria === "ROSTO") {
              setValue("rgb", undefined);
            } else {
              setValue("mst", undefined);
              setValue("subtom", undefined);
              setValue("rgb", undefined);
            }

            handleSubmit(e);
          }}
        >
          <div
            {...getRootProps()}
            className="mt-4 mb-6 flex h-32 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-rose-300 p-4"
          >
            <input {...getInputProps()} />
            {fotos.length > 0 ? (
              <div className="flex gap-4">
                {fotos.map((foto, index) => (
                  <div key={index} className="relative">
                    <Image
                      src={URL.createObjectURL(foto)}
                      alt={`Foto ${index}`}
                      width={250}
                      height={250}
                      className="h-28 w-28 rounded-lg object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute right-1 top-1 rounded-full bg-red-500 px-2 py-1 text-xs text-white"
                    >
                      X
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-gray-600">Arraste ou clique para adicionar até 3 imagens</span>
            )}
          </div>

          <Input label="Nome do produto" {...register("nome")} />
          <Textarea label="Descrição do produto" {...register("descricao")} />
          <Input
            label="Preço do produto"
            type="text"
            {...register("preco", {
              setValueAs: (v) => parseFloat(formatPreco(v)),
            })}
          />

          <Input
            label="Preço com desconto"
            type="text"
            {...register("preco_desconto", {
              setValueAs: (v) => parseFloat(formatPreco(v)),
            })}
          />
          <Input label="Quantidade em estoque" type="number" {...register("estoque")} />
          <Input label="Categoria" as="select" options={categorias} {...register("categoria")} />
          <Input label="Subcategoria" as="select" options={subcategorias} {...register("subcategoria")} />

          {categoria === "ROSTO" && (
            <>
              <label className="text-sm font-medium text-gray-700">Nível MST</label>
              <select
                {...register("mst", {
                  setValueAs: (v) => (v === "" ? undefined : Number(v)),
                })}
                defaultValue=""
                className="rounded-lg border p-2"
              >
                <option value="">Não selecionado</option>
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>

              <label className="text-sm font-medium text-gray-700">Subtom</label>
              <select
                {...register("subtom", {
                  setValueAs: (v) => (v === "" ? undefined : v),
                })}
                defaultValue=""
                className="rounded-lg border p-2"
              >
                <option value="">Não selecionado</option>
                <option value="frio">Frio</option>
                <option value="quente">Quente</option>
                <option value="neutro">Neutro</option>
              </select>
            </>
          )}

          {categoria === "LABIOS" && (
            <Input
              label="Cor do batom (RGB)"
              placeholder="Ex: #ff0000 para vermelho"
              {...register("rgb", {
                setValueAs: (v) => (v?.trim() === "" ? undefined : v),
              })}
            />
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 w-full rounded-lg bg-rose-400 py-3 font-bold shadow-lg transition-all hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Cadastrando..." : "Cadastrar Produto"}
          </button>
        </form>
      </div>
    </main>
  );
}
