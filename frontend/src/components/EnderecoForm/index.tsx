"use client";

import { useBuscaEndereco } from "@/hooks/useBuscaEndereco";
import { CompraTipo } from "@/schemas/compra";
import { useEffect, useState } from "react";
import { FieldErrors, UseFormRegister, UseFormSetValue } from "react-hook-form";
import { toast } from "react-toastify";
import Input from "../Input";

interface EnderecoFormProps {
  register: UseFormRegister<CompraTipo>;
  setValue: UseFormSetValue<CompraTipo>;
  errors: FieldErrors<CompraTipo>;
}

const EnderecoForm = ({ register, setValue, errors }: EnderecoFormProps) => {
  const [cep, setCep] = useState<string>("");
  const {
    data: endereco,
    isFetching,
    isSuccess,
    isError,
  } = useBuscaEndereco(cep);

  const handleCep = (cep: string) => {
    setCep(cep);
  };

  useEffect(() => {
    if (isSuccess) {
      setValue("rua", endereco.logradouro);
      setValue("bairro", endereco.bairro);
      setValue("cidade", endereco.localidade);
      setValue("estado", endereco.estado);
    }
  }, [isSuccess, endereco, setValue]);

  useEffect(() => {
    if (isError) if (isError) toast.error("CEP inválido");
  }, [isError]);

  if (isFetching) return <p>Buscando endereço...</p>;

  return (
    <form className="flex flex-col px-5">
      <div className="flex gap-1">
        {!isFetching && (
          <span className="flex-1">
            <Input
              label="CEP"
              {...register("cep", {
                onChange: (e) => handleCep(e.target.value),
              })}
              mensagemErro={errors.cep?.message}
            />
          </span>
        )}
        {isSuccess && (
          <>
            <span className="flex-2">
              <Input
                label="Rua"
                {...register("rua")}
                mensagemErro={errors.rua?.message}
              />
            </span>
            <span className="flex-1">
              <Input
                label="Bairro"
                {...register("bairro")}
                mensagemErro={errors.bairro?.message}
              />
            </span>
          </>
        )}
      </div>
      {isSuccess && (
        <div className="flex gap-1">
          <span className="flex-2">
            <Input
              label="Número"
              {...register("numeroCasa")}
              mensagemErro={errors.numeroCasa?.message}
            />
          </span>

          <span className="flex-1">
            <Input
              label="Cidade"
              {...register("cidade")}
              mensagemErro={errors.cidade?.message}
            />
          </span>
          <span className="flex-1">
            <Input
              label="Estado"
              {...register("estado")}
              mensagemErro={errors.estado?.message}
            />
          </span>
        </div>
      )}
    </form>
  );
};

export default EnderecoForm;
