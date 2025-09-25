"use client";
import { RelatorioVendasResposta } from "@/types/vendedor";
import { format } from "date-fns";
import Image from "next/image";

interface TabelaUltimasVendasProps {
  relatorioVendas: RelatorioVendasResposta;
}

const TabelaUltimasVendas = ({ relatorioVendas }: TabelaUltimasVendasProps) => {
  const { vendas } = relatorioVendas;

  return (
    <div>
      <p className="mb-2 text-left text-xl font-bold">
        Últimos Produtos Vendidos
      </p>
      <div className="mb-24 h-64 overflow-auto">
        <table className="table w-full bg-white">
          <thead className="">
            <tr className="bg-gray-100 text-left text-sm">
              <th className="p-3 font-medium">Produto</th>
              <th className="p-3 font-medium">Categoria</th>
              <th className="p-3 font-medium">Data</th>
              <th className="p-3 font-medium">Quantidade</th>
            </tr>
          </thead>
          <tbody>
            {vendas.map((venda) =>
              venda.itemPedido.map((item, idx) => (
                <tr key={idx} className="border-b">
                  <td className="flex items-center gap-2 p-3">
                    <Image
                      src={item.produto.fotos[0].url}
                      alt={item.produto.fotos[0].titulo}
                      width={48}
                      height={48}
                      className="rounded-md"
                    />
                    {item.produto.nome}
                  </td>
                  <td className="p-3">
                    {item.produto.categoria.toLowerCase()}
                  </td>
                  <td className="p-3">
                    {format(new Date(venda.criado_em), "dd/MM/yyyy")}
                  </td>
                  <td className="p-3">{item.quantidade}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TabelaUltimasVendas;
