"use client";
import { useConfirmaPagamento } from "@/hooks/useConfirmaPagamento";
import { Fatura } from "@/types/compra";
import { QRCodeCanvas } from "qrcode.react";
import { FaRegCopy } from "react-icons/fa";
import { toast } from "react-toastify";
import Modal from "../Modal/modal";

interface ModalPagamentoProps {
  fatura: Fatura | undefined;
  isPending: boolean;
  mostrarModal: boolean;
  setMostrarModal: (mostrar: boolean) => void;
}

interface QrcodeContainerProps {
  fatura: Fatura | undefined;
}

const QrcodeContainer = ({ fatura }: QrcodeContainerProps) => {
  const { mutate: confirmarPagamento } = useConfirmaPagamento();

  const handleCopiarParaClipboard = (texto: string) => {
    navigator.clipboard.writeText(texto);
    toast.success("Contéudo copiado");
  };

  if (!fatura) return null;

  if (fatura.tipo_metodo_id === "master" || fatura.tipo_metodo_id === "visa") {
    return (
      <p
        className="cursor-pointer text-blue-500 underline"
        onClick={() => confirmarPagamento(fatura.identificador_externo)}
      >
        Pagamento Aprovado!
      </p>
    );
  }

  const conteudo_qrcode = (
    fatura.tipo_metodo_id === "pix" ? fatura.qrcode : fatura?.boleto_url
  ) as string;

  return (
    <span className="flex flex-col items-center justify-center">
      <QRCodeCanvas
        value={conteudo_qrcode}
        size={250}
        bgColor="#ffffff"
        fgColor="#000000"
        level="H"
      />

      <p className="mt-3 flex w-max cursor-pointer items-center justify-center border-black bg-white p-1 text-black">
        {fatura.tipo_metodo_id === "pix" ? (
          <>
            Escaneie o qrcode ou copie o pix aqui
            <FaRegCopy
              size={20}
              onClick={() => {
                handleCopiarParaClipboard(fatura.qrcode as string);
                confirmarPagamento(fatura.identificador_externo);
              }}
              className="ml-2 cursor-pointer"
            />
          </>
        ) : (
          <span>
            Escaneie o qrcode ou{" "}
            <a
              href={conteudo_qrcode}
              target="_blank"
              className="text-blue-500 underline"
              onClick={() => confirmarPagamento(fatura.identificador_externo)}
            >
              clique neste link{" "}
            </a>
            para acessar o boleto
          </span>
        )}
      </p>
    </span>
  );
};

const ModalPagamento = ({
  fatura,
  isPending,
  mostrarModal,
  setMostrarModal,
}: ModalPagamentoProps) => {
  return (
    <Modal mostrar={mostrarModal}>
      <p className="text-xl font-bold text-black">Pagamento</p>

      <div className="w-full p-4 text-black">
        {isPending ? "Carregando..." : <QrcodeContainer fatura={fatura} />}
      </div>
      {!isPending && (
        <button
          className="mt-3 w-full rounded-sm bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
          onClick={() => setMostrarModal(false)}
        >
          Fechar
        </button>
      )}
    </Modal>
  );
};

export default ModalPagamento;
