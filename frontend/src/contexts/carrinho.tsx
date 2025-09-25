"use client";

import { ItemCarrinho } from "@/types";
import { ItemPedido } from "@/types/pedido";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface CarrinhoProviderProps {
  children: ReactNode;
}

interface CarrinhoContextProps {
  carrinho: ItemCarrinho[];
  valorTotal: () => number;
  retornaItensPedido: () => ItemPedido[];
  adicionaItemCarrinho: (item: ItemCarrinho) => void;
  removeItemCarrinho: (id: string) => void;
  atualizaQuantidade: (id: string, quantidade: number) => void;
  limparCarrinho: () => void;
}

export const CarrinhoContext = createContext<CarrinhoContextProps>({
  carrinho: [],
  valorTotal: () => 0,
  retornaItensPedido: () => [],
  adicionaItemCarrinho: () => {},
  removeItemCarrinho: () => {},
  atualizaQuantidade: () => {},
  limparCarrinho: () => {},
});

export const useCarrinhoProvider = () => {
  return useContext(CarrinhoContext);
};

const CarrinhoProvider = ({ children }: CarrinhoProviderProps) => {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

  useEffect(() => {
    const carrinhoSalvo = JSON.parse(localStorage.getItem("carrinho") || "[]");
    if (Array.isArray(carrinhoSalvo)) {
      setCarrinho(carrinhoSalvo);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }, [carrinho]);

  const valorTotal = () =>
    carrinho.reduce((total, item) => {
      const precoItem =
        Number(item.preco_desconto) > 0
          ? Number(item.preco_desconto)
          : Number(item.preco);
      return total + precoItem * item.quantidade;
    }, 0);

  const retornaItensPedido = () => {
    const itensPedido = carrinho.map((item) => ({
      preco_unitario: Number(item.preco),
      quantidade: Number(item.quantidade),
      produtoId: item.id_produto,
    }));

    return itensPedido;
  };

  const adicionaItemCarrinho = (item: ItemCarrinho) => {
    setCarrinho((prevCarrinho) => {
      const itemExistente = prevCarrinho.find(
        (p) => p.id_produto === item.id_produto,
      );

      if (itemExistente) {
        return prevCarrinho.map((p) =>
          p.id_produto === item.id_produto
            ? { ...p, quantidade: p.quantidade + item.quantidade }
            : p,
        );
      } else {
        return [...prevCarrinho, { ...item, quantidade: item.quantidade || 1 }];
      }
    });
  };

  const removeItemCarrinho = (id: string) => {
    setCarrinho((prevCarrinho) =>
      prevCarrinho.filter((item) => item.id_produto !== id),
    );
  };

  const atualizaQuantidade = (id: string, quantidade: number) => {
    setCarrinho((prevCarrinho) =>
      prevCarrinho.map((item) =>
        item.id_produto === id ? { ...item, quantidade } : item,
      ),
    );
  };

  const limparCarrinho = () => {
    setCarrinho([]);
    localStorage.removeItem("carrinho");
  };

  return (
    <CarrinhoContext.Provider
      value={{
        carrinho,
        valorTotal,
        retornaItensPedido,
        adicionaItemCarrinho,
        removeItemCarrinho,
        atualizaQuantidade,
        limparCarrinho,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
};

export default CarrinhoProvider;
