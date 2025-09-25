/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useAtualizarProduto } from "@/hooks/useAtualizarProduto";
import { useListaProdutoVendedor } from "@/hooks/useListaProdutoVendedor";
import { ProdutoCompleto } from "@/types";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Pencil, X } from "lucide-react";
import React from "react";

export default function AjusteEstoque() {
  const { sessao } = useAutenticacaoProvider();
  const id_vendedor = sessao?.uid;
  const { produtos, isLoading, isError } = useListaProdutoVendedor(id_vendedor || "");
  const { mutate: atualizarProduto } = useAtualizarProduto();

  const [produtoSelecionado, setProdutoSelecionado] = useState<ProdutoCompleto | null>(null);
  const [quantidade, setQuantidade] = useState<number>(0);
  const [preco, setPreco] = useState<number>(0);
  const [precoDesconto, setPrecoDesconto] = useState<number>(0);
  const [confirmacaoDeletar, setConfirmacaoDeletar] = useState(false);
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);

  const [rgb, setRgb] = useState<string>("");
  const [subtom, setSubtom] = useState<string>("");
  const [mst, setMst] = useState<number | null>(null);

  const [fotos, setFotos] = useState<(string | null)[]>([null, null, null]);

  const abrirModal = (produto: ProdutoCompleto) => {
    setProdutoSelecionado(produto);
    setQuantidade(produto.estoque || 0);
    setPreco(produto.preco);
    setPrecoDesconto(produto.preco_desconto);
    setRgb(produto.rgb ?? "");
    setSubtom(produto.subtom ?? "");
    setMst(produto.mst ?? null);
    const imgs = produto.fotos?.slice(0, 3).map(f => f.url) ?? [];
    setFotos([...imgs, ...Array(3 - imgs.length).fill(null)]);
    setConfirmacaoDeletar(false);
  };

  const fecharModal = () => setProdutoSelecionado(null);

  const toggleExpand = (id: string) => {
    setExpandedRowId(prev => (prev === id ? null : id));
  };

  const handleAtualizarProduto = () => {
    if (!produtoSelecionado) return;
  
    if (quantidade <= 0 || !Number.isInteger(quantidade)) {
      alert("Estoque deve ser um número inteiro maior que zero.");
      return;
    }
  
    if (preco <= 0) {
      alert("Preço é obrigatório e deve ser maior que zero.");
      return;
    }
  
    // Helper para transformar valores omitidos em null
    const omitidoParaNull = (valor: any) =>
      valor === undefined || valor === "" || Number.isNaN(valor) ? null : valor;
  
    atualizarProduto(
      {
        ...produtoSelecionado,
        estoque: quantidade,
        preco,
        preco_desconto: omitidoParaNull(precoDesconto),
        rgb: produtoSelecionado.categoria === "LABIOS" ? omitidoParaNull(rgb) : null,
        subtom: produtoSelecionado.categoria === "ROSTO" ? omitidoParaNull(subtom) : null,
        mst: produtoSelecionado.categoria === "ROSTO" ? omitidoParaNull(mst) : null,
        fotos: fotos
          .filter(Boolean)
          .map((url) => ({ url: url!, titulo: "Imagem atualizada" })),
      },
      { onSuccess: () => fecharModal() }
    );
  };
  

  const handleDeletarProduto = () => {
    if (!produtoSelecionado || !confirmacaoDeletar) return;
    atualizarProduto(
      {
        ...produtoSelecionado,
        ativo: false,
        estoque: 0,
      },
      { onSuccess: () => fecharModal() }
    );
  };

  const handleRemoveFoto = (index: number) => {
    const novas = [...fotos];
    if (novas.filter(Boolean).length <= 1) return;
    novas[index] = null;
    setFotos(novas);
  };

  const handleSelectFoto = (index: number) => {
    const url = prompt("Insira a URL da nova imagem:");
    if (url) {
      const novas = [...fotos];
      novas[index] = url;
      setFotos(novas);
    }
  };

  function EditableField({
    label,
    value,
    setValue,
    type,
    canClear = false,
  }: {
    label: string;
    value: any;
    setValue: (v: any) => void;
    type: string;
    canClear?: boolean;
  }) {
    const [editing, setEditing] = useState(false);
    const [tempValue, setTempValue] = useState<any>(value);
  
    useEffect(() => {
      setTempValue(value);
    }, [value]);
  
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let input = e.target.value;
      if (type === "number") {
        input = input.replace(",", ".");
        if (/^\d*\.?\d*$/.test(input)) {
          setTempValue(input);
        }
      } else {
        setTempValue(input);
      }
    };
  
    const handleEditToggle = () => {
      setEditing(!editing);
      if (!editing) setTempValue(value);
    };
  
    const handleSave = () => {
      if (tempValue === "" || tempValue === null) {
        if (canClear) {
          setValue(null);
          setEditing(false);
          return;
        } else {
          alert("Este campo não pode estar vazio.");
          return;
        }
      }
  
      const finalValue =
        type === "number"
          ? parseFloat(tempValue.toString().replace(",", "."))
          : tempValue;
  
      if (type === "number" && isNaN(finalValue)) {
        if (canClear) {
          setValue(null);
          setEditing(false);
          return;
        } else {
          alert("Digite um valor numérico válido.");
          return;
        }
      }
  
      setValue(finalValue);
      setEditing(false);
    };
  
    const handleClear = () => {
      setTempValue(null);
    };
  
    return (
      <div className="mb-3">
        <label className="block mb-1">{label}</label>
        <div className="flex gap-2 items-center">
          <input
            type={type}
            value={editing ? tempValue ?? "" : value ?? ""}
            onChange={handleChange}
            disabled={!editing}
            className={`w-full rounded-md border p-2 ${!editing ? "bg-gray-100 text-gray-500" : ""}`}
          />
          {editing ? (
            <>
              <button onClick={handleSave} className="text-sm text-green-500">
                Salvar
              </button>
              <button onClick={handleEditToggle} className="text-sm text-red-500">
                Cancelar
              </button>
              {canClear && (
                <button onClick={handleClear} className="text-sm text-gray-500">
                  Omitir valor
                </button>
              )}
            </>
          ) : (
            <button onClick={handleEditToggle} className="text-sm text-blue-500">
              <Pencil size={16} />
            </button>
          )}
        </div>
      </div>
    );
  }
  

  if (isLoading) return <p>Carregando produtos...</p>;
  if (isError) return <p>Erro ao carregar produtos.</p>;


  return (
    <main className="flex flex-col items-center p-6">
      <h1 className="mb-6 text-3xl font-bold">Gerenciamento de Produtos</h1>

      {/* Tabela de Produtos */}
      <div className="w-full max-w-6xl rounded-xl bg-white p-6 shadow-lg">
      <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm">
              <th className="p-3">Imagem</th>
              <th className="p-3">Nome</th>
              <th className="p-3">Preço</th>
              <th className="p-3">Preco com Desconto</th>
              <th className="p-3">Estoque</th>
              <th className="p-3">Status</th>
              <th className="p-3">Atualizado em</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtos.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-4 text-center text-gray-500">
                  Nenhum produto encontrado.
                </td>
              </tr>
            ) : (
              produtos.map((produto) => (
                <React.Fragment key={produto.id_produto}>
                  <tr className="border-b">
                  <td className="p-3">
                    <div className="h-16 w-16 overflow-hidden rounded-md bg-gray-100">
                      <Image
                        src={produto.fotos?.[0]?.url || "/image/prod-placeholder.jpg"}
                        alt={produto.nome}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </td>
                    <td className="p-3 flex items-center gap-2">
                      {(produto.categoria === "ROSTO" || produto.categoria === "LABIOS") && (
                        <button onClick={() => toggleExpand(produto.id_produto)}>
                          {expandedRowId === produto.id_produto ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      )}
                      {produto.nome}
                    </td>
                    <td className="p-3 font-semibold text-green-600">R$ {produto.preco}</td>
                    <td className="p-3 text-red-500">
                    {produto.preco_desconto != null && produto.preco_desconto > 0
                      ? `R$ ${produto.preco_desconto}`
                      : "—"}
                  </td>

                    <td className="p-3">{produto.estoque}</td>
                    <td className="p-3 font-semibold">
                      {produto.ativo ? (
                        <span className="text-green-600">Ativo</span>
                      ) : (
                        <span className="text-red-600">Deletado</span>
                      )}
                    </td>
                    <td className="p-3">
                      {format(new Date(produto.atualizado_em), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => abrirModal(produto)}
                        className={`rounded-lg px-3 py-2 transition ${
                          produto.ativo
                            ? "bg-rose-400 text-white hover:bg-rose-500"
                            : "cursor-not-allowed bg-gray-300 text-gray-500"
                        }`}
                        disabled={!produto.ativo}
                      >
                        Modificar
                      </button>
                    </td>
                  </tr>

                  {expandedRowId === produto.id_produto &&
                    (produto.categoria === "ROSTO" || produto.categoria === "LABIOS") && (
                      <tr className="border-b bg-gray-50 text-sm text-gray-600">
                        <td colSpan={8} className="px-3 py-2">
                          {produto.categoria === "ROSTO" && (
                            <p>
                              MST: {produto.mst != null ? produto.mst : "valor omitido"} |{" "}
                              Subtom: {produto.subtom ? produto.subtom : "valor omitido"}
                            </p>
                          )}
                          {produto.categoria === "LABIOS" && (
                            <p>
                              Cor (RGB):{" "}
                              <span className="font-mono">
                                {produto.rgb ? produto.rgb : "valor omitido"}
                              </span>
                            </p>
                          )}
                        </td>
                      </tr>
                    )}

                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {produtoSelecionado && (
          <div className="bg-opacity-50 fixed inset-0 flex items-center justify-center bg-black z-50">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-xl font-bold text-rose-400">Modificar Produto</h2>

              {/* Imagens */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {fotos.map((foto, i) => (
                  <div key={i} className="relative h-24 w-24 rounded-lg border border-dashed border-rose-300 flex items-center justify-center bg-gray-50">
                    {foto ? (
                      <>
                        <Image src={foto} alt={`foto-${i}`} fill className="object-cover rounded-lg" />
                        <button onClick={() => handleRemoveFoto(i)} className="absolute top-1 right-1 rounded-full bg-red-500 text-xs px-1 text-white">
                          <X size={12} />
                        </button>
                        <button onClick={() => handleSelectFoto(i)} className="absolute bottom-1 right-1 rounded-full bg-blue-500 text-xs px-1 text-white">
                          <Pencil size={12} />
                        </button>
                      </>
                    ) : (
                      <button onClick={() => handleSelectFoto(i)} className="text-xs text-gray-400">+ Adicionar</button>
                    )}
                  </div>
                ))}
              </div>

              {/* Campos obrigatórios (sem botão limpar) */}
              <EditableField label="Estoque" value={quantidade} setValue={setQuantidade} type="number" />
              <EditableField label="Preço" value={preco} setValue={setPreco} type="number" />

              {/* Campos opcionais com botão limpar */}
              <EditableField label="Desconto" value={precoDesconto} setValue={setPrecoDesconto} type="number" canClear />

              {produtoSelecionado.categoria === "LABIOS" && (
                <EditableField label="Cor (RGB)" value={rgb} setValue={setRgb} type="text" canClear />
              )}

              {produtoSelecionado.categoria === "ROSTO" && (
                <>
                  {/* MST - Select com botão limpar */}
                  <div className="mb-3">
                    <label className="block mb-1">MST</label>
                    <div className="flex items-center gap-2">
                      <select
                        value={mst ?? ""}
                        onChange={(e) => setMst(e.target.value ? Number(e.target.value) : null)}
                        className="w-full rounded-md border p-2"
                      >
                        <option value="">Omitir informacao</option>
                        {Array.from({ length: 10 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </select>
                      <button onClick={() => setMst(null)} className="text-xs text-gray-500">
                        Omitir informacao
                      </button>
                    </div>
                  </div>

                  {/* Subtom - Select com editar e limpar */}
                  <div className="mb-3">
                    <label className="block mb-1">Subtom</label>
                    <div className="flex items-center gap-2">
                      <select
                        value={subtom}
                        onChange={(e) => setSubtom(e.target.value)}
                        className="w-full rounded-md border p-2"
                      >
                        <option value="">Omitir informacao</option>*
                        <option value="quente">Quente</option>
                        <option value="frio">Frio</option>
                        <option value="neutro">Neutro</option>
                      </select>
                      <button onClick={() => setSubtom("")} className="text-xs text-gray-500">
                        Omitir informacao
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Ações */}
              <div className="mt-4 flex justify-between">
                <button onClick={handleAtualizarProduto} className="rounded-lg bg-green-500 px-4 py-2 text-white">
                  Salvar
                </button>
                <button
                  onClick={handleDeletarProduto}
                  className={`rounded-lg px-4 py-2 ${
                    confirmacaoDeletar
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : "cursor-not-allowed bg-gray-300 text-gray-500"
                  }`}
                  disabled={!confirmacaoDeletar}
                >
                  Deletar
                </button>
                <button onClick={fecharModal} className="rounded-lg bg-gray-300 px-4 py-2 text-gray-700">
                  Cancelar
                </button>
              </div>

              <div className="mt-2 text-sm text-gray-500">
                <label>
                  <input
                    type="checkbox"
                    className="mr-1"
                    checked={confirmacaoDeletar}
                    onChange={() => setConfirmacaoDeletar(!confirmacaoDeletar)}
                  />
                  Confirmo que desejo excluir este produto
                </label>
              </div>
            </div>
          </div>
        )}

    </main>
  );
}
