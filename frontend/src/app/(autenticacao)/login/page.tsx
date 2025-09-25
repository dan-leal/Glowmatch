"use client";

import { useLoginUsuario } from "@/hooks/useLoginUsuario";
import { LoginSchema } from "@/schemas/login";
import { LoginUsuario } from "@/types/usuario";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginUsuario>({ resolver: zodResolver(LoginSchema) });

  const { mutate: handleLogin } = useLoginUsuario();

  const onSubmit: SubmitHandler<LoginUsuario> = (data) => {
    setIsLoading(true);
    handleLogin(data, {
      onSettled: () => setIsLoading(false), // ✅ Sempre desativa o loading após resposta
    });
  };

  return (
    <div className="flex h-screen">
      {/* Seção esquerda - é para sumir em telas menores como mobile !! */}
      <div className="hidden flex-1 items-center justify-center bg-rose-50 lg:flex">
        <div className="max-w-md p-8 text-center">
          <Image
            width={256}
            height={256}
            src="/image/logo-glow-match-login.svg"
            alt="GlowMatch"
            className="mx-auto mb-4 h-24 w-auto md:h-32"
          />
          <h1 className="mb-6 text-4xl font-bold">GlowMatch</h1>
          <p className="text-lg text-gray-500">
            Bem-vindo(a) de volta! Entre para acessar os melhores produtos de
            beleza.
          </p>
        </div>
      </div>

      {/* Seção da direita - essa tem o form de login, deve se manter !! */}
      <div className="flex w-full items-center justify-center bg-white lg:w-1/2">
        <div className="w-full max-w-md p-6">
          <h1 className="mb-2 text-center text-3xl font-bold">Login</h1>
          <p className="mb-6 text-center text-sm text-gray-500">
            Entre para acessar com sua conta
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                className="mt-1 w-full rounded-md border border-rose-200 p-2 text-sm text-gray-500 transition-colors duration-300 focus:border-rose-200 focus:ring-2 focus:ring-rose-300 focus:ring-offset-2 focus:outline-none"
                placeholder="maria@email.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-error mt-1 text-xs">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Senha</label>
              <input
                type="password"
                className="mt-1 w-full rounded-md border border-rose-200 p-2 text-sm text-gray-500 transition-colors duration-300 focus:border-rose-200 focus:ring-2 focus:ring-rose-300 focus:ring-offset-2 focus:outline-none"
                {...register("senha")}
              />
              {errors.senha && (
                <p className="text-error mt-1 text-xs">
                  {errors.senha.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-rose-400 p-2 text-white transition-colors duration-300 hover:bg-rose-500 focus:bg-black focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:outline-none disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">
                  Ou cadastre-se como
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3">
            <Link href="/cadastro" className="w-full">
              <button className="w-full cursor-pointer rounded-md border border-rose-200 bg-white px-5 py-3 text-center font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50 focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:outline-none">
                Comprador
              </button>
            </Link>

            <Link href="/cadastro-vendedor" className="w-full">
              <button className="w-full cursor-pointer rounded-md border border-rose-200 bg-white px-5 py-3 text-center font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50 focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:outline-none">
                Vendedor
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
