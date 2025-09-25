"use client";

import GraficoProdutosMaisVendidos from "../GraficoProdutosMaisVendidos";
import GraficoVendas from "../GraficoVendas";

const GraficosDashboardVendas = () => {
  return (
    <div className="flex gap-5">
      <GraficoProdutosMaisVendidos />
      <GraficoVendas />
    </div>
  );
};

export default GraficosDashboardVendas;
