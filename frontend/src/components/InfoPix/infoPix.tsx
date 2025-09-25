"use client";

import Image from "next/image";

const InfoPix = () => {
  return (
    <div className="flex flex-col items-center">
      <Image src={"/pix-logo.svg"} width={200} height={200} alt="logo pix" />

      <div className="mt-2">
        <p className="flex items-center text-sm">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-solid border-green-200 text-xs font-semibold">
            1
          </span>{" "}
          <span className="ml-2">- Clique em Finalizar Compra</span>
        </p>
        <p className="mt-3 flex items-center text-sm">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-solid border-green-200 text-xs font-semibold">
            2
          </span>{" "}
          <span className="ml-2">
            - Confirme os dados e faça o pagamento pelo seu app do banco
          </span>
        </p>
      </div>
    </div>
  );
};

export default InfoPix;
