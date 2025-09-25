"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useProdutosMaisVendidos } from "@/hooks/useProdutosMaisVendidos";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const GraficoProdutosMaisVendidos = () => {
  const { sessao } = useAutenticacaoProvider();
  const { data: produtos, isPending } = useProdutosMaisVendidos(
    sessao?.uid ?? "",
  );

  const nomesCompletos = produtos.map((p) => p.nome);
  const quantidades = produtos.map((p) => p.total_vendido);

  if (isPending) return null;

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: { show: false },
    },

    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: nomesCompletos.map((nome) => nome.substring(0, 10)),
    },
    tooltip: {
      x: {
        formatter: (_, { dataPointIndex }) => nomesCompletos[dataPointIndex],
      },
    },
    colors: ["#3b82f6"],
  };

  const series = [
    {
      name: "Quantidade",
      data: quantidades,
    },
  ];

  return (
    <div className="h-full flex-1 rounded-2xl border-2 bg-white p-5">
      <p className="text-xl font-bold">Produtos mais vendidos</p>
      <Chart options={options} series={series} type="bar" height={300} />
    </div>
  );
};

export default GraficoProdutosMaisVendidos;
