"use client";

import DashBoardCard from "@/components/DashBoardCard";
import GraficosDashboardVendas from "@/components/GraficosDashboardVendas";
import TabelaUltimasVendas from "@/components/TabelaUltimasVendas";
import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useRelatorioVendas } from "@/hooks/useRelatorioVendas";
import { QueryRelatorioVendas } from "@/types/vendedor";
import { useEffect, useState } from "react";
import { FiUsers } from "react-icons/fi";
import { GoPackage } from "react-icons/go";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

const RelatorioVendas = () => {
  const { sessao } = useAutenticacaoProvider();
  const [query, setQuery] = useState<QueryRelatorioVendas>(() => {
    return {
      vendedorId: (sessao?.uid as string) ?? undefined,
    };
  });

  useEffect(() => {
    if (sessao?.uid) setQuery((prev) => ({ ...prev, vendedorId: sessao.uid }));
  }, [sessao?.uid]);

  const { relatorioVendas, isPending } = useRelatorioVendas(query);

  if (isPending) return <p className="text-4xl text-black">Carregando...</p>;
  if (!relatorioVendas) return null;

  return (
    <main className="items-startgap-4 flex h-screen w-screen flex-col p-5 text-black">
      <div className="flex w-full flex-col items-center gap-8 bg-gray-50 px-20">
        <p className="w-full text-center text-4xl font-bold">
          Dashboard de Vendas
        </p>

        <div className="flex w-full gap-5">
          <DashBoardCard
            icone={RiMoneyDollarCircleLine}
            titulo="Ganhos"
            valor={`${relatorioVendas?.valor_total_vendas.toLocaleString("pt-br", { style: "currency", currency: "BRL" })}`}
          />
          <DashBoardCard
            icone={GoPackage}
            titulo="Pedidos"
            valor={`${relatorioVendas?.quantidade_vendas}`}
          />
          <DashBoardCard
            icone={FiUsers}
            titulo="Clientes"
            valor={`${relatorioVendas?.quantidade_clientes}`}
          />
        </div>

        <div className="w-full">
          <GraficosDashboardVendas />
        </div>
        <div className="w-full">
          <TabelaUltimasVendas relatorioVendas={relatorioVendas} />
        </div>
      </div>
    </main>
  );
};

export default RelatorioVendas;
