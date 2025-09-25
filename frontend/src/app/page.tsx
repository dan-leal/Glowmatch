"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white md:flex-row">
      {/* Seção da esquerda - Logo grande */}
      <section className="flex items-center justify-center bg-rose-50 p-12 md:w-1/2">
        <Image
          height={512}
          width={512}
          src="/image/logo-glowmatch-lading-page.svg"
          alt="Logo GlowMatch"
          className="h-[320px] w-auto md:h-[380px] xl:h-[420px]"
        />
      </section>

      {/* Seção da direita - Texto e ações */}
      <section className="flex flex-col items-center justify-center px-8 py-16 text-center md:w-1/2 md:p-20">
        <h1 className="mb-4 text-4xl font-extrabold text-gray-800 md:text-5xl">
          Descubra sua beleza natural
        </h1>
        <p className="mb-10 max-w-xl text-lg text-gray-600 md:text-xl">
          Recomendamos os melhores produtos de beleza usando inteligência
          artificial, conectando você às escolhas perfeitas para o seu estilo.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
          <Link
            href="/login"
            className="w-full rounded-lg bg-rose-400 px-6 py-3 text-center text-white transition hover:bg-rose-500 sm:w-auto"
          >
            Já tenho uma conta
          </Link>

          <Link
            href="/produtos"
            className="w-full rounded-lg border border-rose-200 px-6 py-3 text-center transition hover:bg-rose-50 sm:w-auto"
          >
            Veja nossos produtos
          </Link>
        </div>
      </section>
    </main>
  );
}
