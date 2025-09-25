"use client";

import Input from "@/components/Input";
import { useCadastroUsuario } from "@/hooks/useCadastraUsuario";
import { CadastroSchema } from "@/schemas/cadastro";
import { TipoUsuario } from "@/types/usuario";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

type Cadastro = z.infer<typeof CadastroSchema>;

const CadastroVendedor = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Cadastro>({ resolver: zodResolver(CadastroSchema) });
  const { mutate: cadastroUsuario } = useCadastroUsuario();

  const onSubmit: SubmitHandler<Cadastro> = (data) => {
    cadastroUsuario({
      ...data,
      tipo_usuario: TipoUsuario.VENDEDOR,
    });
  };

  return (
    <main className="flex h-screen w-screen items-start justify-center p-5">
      <div className="w-[30%] flex-col rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold">Cadastro de Vendedor</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 flex h-[50%] flex-col"
        >
          <Input
            label="Nome"
            mensagemErro={errors.nome?.message}
            {...register("nome")}
          />
          <Input
            label="Nome de usuário"
            mensagemErro={errors.nome_usuario?.message}
            {...register("nome_usuario")}
          />
          <Input
            label="Email"
            placeholder="maria@email.com"
            mensagemErro={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Senha"
            type="password"
            mensagemErro={errors.senha?.message}
            {...register("senha")}
          />
          <button className="mt-1 w-full rounded-lg bg-rose-400 py-3 font-bold shadow-lg transition-all hover:bg-rose-500">
            Efetuar Cadastro
          </button>

          <div className="mt-4 text-center text-sm text-gray-600">
            <p>
              Já tem uma conta?{" "}
              <Link href="/login" className="text-black hover:underline">
                Entre aqui
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CadastroVendedor;
