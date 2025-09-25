"use client";
import { CompraTipo } from "@/schemas/compra";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import Input from "../Input";
import SelectInput from "../SelectInput";

interface CartaoCreditoFormProps {
  valorTotal: number;
  register: UseFormRegister<CompraTipo>;
  errors: FieldErrors<CompraTipo>;
}

const CartaoCreditoForm = ({
  valorTotal,
  register,
  errors,
}: CartaoCreditoFormProps) => {
  const parcelas = Array.from({ length: 5 }, (_, i) => {
    return {
      opcao: `${i + 1} x R$ ${(valorTotal / (i + 1)).toFixed(2)}`,
      valor: i + 1,
    };
  });
  const meses = Array.from({ length: 12 }, (_, i) => {
    return { opcao: String(i + 1), valor: i + 1 };
  });
  const anos = Array.from({ length: 16 }, (_, i) => {
    return { opcao: String(i + 1), valor: i + 1 };
  });

  return (
    <div className="flex items-center justify-center px-3 text-left text-sm">
      <form className="flex flex-col gap-2">
        <Input
          label="Número do cartão"
          {...register("numeroCartao")}
          type="number"
          mensagemErro={errors.numeroCartao?.message}
        />
        {/* 
                          <Input
                            label="Bandeira"
                            as="select"
                            options={["mastercard", "visa"]}
                          /> */}
        <SelectInput
          label="Parcelas"
          opcoes={parcelas}
          {...register("parcelas")}
          mensagemErro={errors.parcelas?.message}
        />

        <div className="flex items-start gap-2">
          <SelectInput
            label="Mês"
            opcoes={meses}
            {...register("mes")}
            mensagemErro={errors.mes?.message}
          />
          <SelectInput
            label="Ano"
            opcoes={anos}
            {...register("ano")}
            mensagemErro={errors.ano?.message}
          />

          <span className="shrink-3">
            <Input
              label="Código de segurança (CVV)"
              {...register("codigo")}
              type="number"
              mensagemErro={errors.codigo?.message}
            />
          </span>
        </div>
      </form>
    </div>
  );
};

export default CartaoCreditoForm;
