import { CompraTipo } from "@/schemas/compra";
import { FieldErrors, UseFormRegister, UseFormSetValue } from "react-hook-form";
import Input from "../Input";

interface DadosPessoaisFormProps {
  register: UseFormRegister<CompraTipo>;
  setValue: UseFormSetValue<CompraTipo>;
  errors: FieldErrors<CompraTipo>;
}

const DadosPessoaisForm = ({
  register,
  setValue,
  errors,
}: DadosPessoaisFormProps) => {
  const formatarCPF = (valor: string) => {
    const valorFormatado = valor
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    setValue("cpf", valorFormatado);
  };

  const formatarTelefone = (valor: string) => {
    const valorFormatado = valor
      .replace(/\D/g, "")
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d{1,4})$/, "$1-$2");

    setValue("telefone", valorFormatado);
  };

  return (
    <form className="flex flex-col px-5">
      <Input
        label="E-mail"
        {...register("email")}
        placeholder="maria@email.com"
        mensagemErro={errors.email?.message}
      />

      <div className="flex gap-1">
        <span className="w-1/2">
          <Input
            label="Nome"
            {...register("nome")}
            mensagemErro={errors.nome?.message}
          />
        </span>
        <span className="w-1/2">
          <Input
            label="Sobrenome"
            {...register("sobrenome")}
            mensagemErro={errors.sobrenome?.message}
          />
        </span>
      </div>

      <div className="flex gap-1">
        <span className="w-1/2">
          <Input
            label="CPF"
            {...register("cpf", {
              onChange: (e) => formatarCPF(e.target.value),
            })}
            placeholder="000.000.000-00"
            maxLength={14}
            mensagemErro={errors.cpf?.message}
          />
        </span>
        <span className="w-1/2">
          <Input
            label="Telefone"
            {...register("telefone", {
              onChange: (e) => formatarTelefone(e.target.value),
            })}
            placeholder="(00) 00000-0000"
            maxLength={15}
            mensagemErro={errors.telefone?.message}
          />
        </span>
      </div>

      {/* <button
        type="submit"
        className="mt-1 w-full cursor-pointer rounded-lg bg-rose-500 py-3 font-bold text-white shadow-lg transition-all hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Confirmar Dados
      </button> */}
    </form>
  );
};

export default DadosPessoaisForm;
