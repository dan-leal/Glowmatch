"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useVendasPorMes } from "@/hooks/useVendasPorMes";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const GraficoVendas = () => {
  const { sessao } = useAutenticacaoProvider();
  const { data: vendasPorMes, isPending } = useVendasPorMes(sessao?.uid ?? "");

  const meses = vendasPorMes?.meses ?? [];
  const quantidades = vendasPorMes?.quantidades ?? [];

  if (isPending) return null;

  const options: ApexOptions = {
    dataLabels: {
      enabled: false,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.9,
        stops: [0, 90, 100],
      },
    },
    xaxis: {
      categories: meses,
    },
  };

  const series = [
    {
      name: "Vendas",
      data: quantidades,
    },
  ];

  return (
    <div className="flex-2 rounded-2xl border-2 bg-white p-5">
      <p className="text-xl font-bold">Vendas Mensais</p>

      <Chart options={options} series={series} type="area" height={300} />
    </div>
  );
};

export default GraficoVendas;
