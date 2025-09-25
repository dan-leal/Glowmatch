"use client";

import { IconType } from "react-icons/lib";

interface DashBoardCardProps {
  icone: IconType;
  titulo: string;
  valor: string;
}

const DashBoardCard = ({ icone: Icone, titulo, valor }: DashBoardCardProps) => {
  return (
    <div className="h-36 flex-1 rounded-2xl border-2 bg-white px-5">
      <Icone size={40} className="mt-5" />
      <p className="mt-2 text-sm text-gray-600">{titulo}</p>
      <p className="text-2xl font-bold">{valor}</p>
    </div>
  );
};

export default DashBoardCard;
