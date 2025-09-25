"use client";

import { useAutenticacaoProvider } from "@/contexts/autenticacao";
import { useLogout } from "@/hooks/useLogout";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FaBars,
  FaSearch,
  FaShoppingCart,
  FaSignOutAlt,
  FaTimes,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const { logout } = useLogout();
  const { sessao } = useAutenticacaoProvider();

  const tipoUsuario = sessao?.tipo_usuario

  return (
    <nav className="min-h-20 bg-rose-400 p-3 text-white md:min-h-24">
      <div className="container mx-auto flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            height={512}
            width={512}
            src="/image/logo-glow-match.svg"
            alt="Logo GlowMatch"
            className="mt-2 h-16 w-auto md:h-20"
          />
        </Link>

        {/* MENU PARA TELAS GRANDES */}
        <ul className="hidden space-x-6 md:flex">
          <li>
            <Link
              href="/produtos"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Todos os Produtos
            </Link>
          </li>

          <li className="group relative">
            <Link
              href="/boca"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Boca
            </Link>
            <ul className="absolute left-0 z-50 hidden w-48 bg-white text-black shadow-lg group-hover:block">
              <li className="p-2 hover:bg-gray-200">
                <Link href="#" className="hover:text-rose-400">
                  Batom Líquido
                </Link>
              </li>
              <li className="p-2 hover:bg-gray-200 hover:text-rose-400">
                <Link href="#">Balm</Link>
              </li>
              <li className="p-2 hover:bg-gray-200 hover:text-rose-400">
                <Link href="#">Gloss Labial</Link>
              </li>
            </ul>
          </li>

          <li className="group relative">
            <Link
              href="#"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Olhos
            </Link>
            <ul className="absolute left-0 z-50 hidden w-48 bg-white text-black shadow-lg group-hover:block">
              <li className="p-2 hover:bg-gray-200 hover:text-rose-400">
                <Link href="#">Delineador</Link>
              </li>
              <li className="p-2 hover:bg-gray-200 hover:text-rose-400">
                <Link href="#">Lápis de Olho</Link>
              </li>
              <li className="p-2 hover:bg-gray-200 hover:text-rose-400">
                <Link href="#">Máscara de Cílios</Link>
              </li>
            </ul>
          </li>

          <li>
            <Link
              href="#"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Rosto
            </Link>
          </li>

          <li>
            <Link
              href="#"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Skincare
            </Link>
          </li>

          <li>
            <Link
              href="#"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Kits
            </Link>
          </li>

          <li>
            <Link
              href="/analisar"
              className="text-lg font-semibold hover:text-rose-200"
            >
              Tone Match
            </Link>
          </li>
        </ul>

        {/* ÍCONES DE PESQUISA, CARRINHO E PERFIL */}
        <div className="hidden items-center space-x-4 md:flex">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full rounded-sm bg-white px-4 py-1 text-black focus:ring-2 focus:ring-rose-200 focus:outline-hidden"
            />
            <FaSearch className="absolute top-1/2 right-2 -translate-y-1/2 transform text-rose-200 hover:text-rose-300" />
          </div>

          <Link href="/carrinho" className="cursor-pointer hover:text-rose-200">
            <FaShoppingCart size={20} />
          </Link>

          {!sessao ? (
            <button
              onClick={() => router.push("/login")}
              className="cursor-pointer hover:text-rose-200 focus:outline-hidden"
            >
              <FaUserPlus size={20} />
            </button>
          ) : (
            <div className="group relative">
              <button className="hover:text-rose-200 focus:outline-hidden">
                <FaUser size={20} className="cursor-pointer" />
              </button>
              {/* Menu suspenso do perfil */}
              <ul className="absolute right-0 z-50 hidden w-48 bg-white text-black shadow-lg group-hover:block">
                <li className="cursor-pointer p-2 hover:bg-gray-200 hover:text-rose-400">
                  <Link href="/pedidos">Histórico de Pedidos</Link>
                </li>
                {tipoUsuario === "VENDEDOR" && (
                  <li className="cursor-pointer p-2 hover:bg-gray-200 hover:text-rose-400">
                    <Link href="/central-vendedor">Central vendedor</Link>
                  </li>
                )}

                <li className="cursor-pointer p-2 hover:bg-gray-200 hover:text-rose-400">
                  <button onClick={() => logout()} className="w-full text-left">
                    Sair
                  </button>
                </li>
              </ul>
            </div>
          )}

          {/* Ícone de logout */}
          {sessao && (
            <button
              onClick={() => logout()}
              className="mb-1 cursor-pointer hover:text-rose-200"
            >
              <FaSignOutAlt size={20} />
            </button>
          )}
        </div>

        {/* MENU HAMBÚRGUER PARA MOBILE */}
        <button
          className="focus:outline-hidden md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      <div
        className={`transition-all duration-300 md:hidden ${menuOpen ? "block" : "hidden"}`}
      >
        <ul className="flex flex-col items-center space-y-4 bg-rose-400 py-4">
          <li>
            <Link
              href="/produtos"
              className="text-lg font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Todos os Produtos
            </Link>
          </li>
          <li>
            <Link
              href="/boca"
              className="text-lg font-semibold hover:text-rose-200"
              onClick={() => setMenuOpen(false)}
            >
              Boca
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="text-lg font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Olhos
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="text-lg font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Rosto
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="text-lg font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Skincare
            </Link>
          </li>
          <li>
            <Link
              href="#"
              className="text-lg font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Kits
            </Link>
          </li>
          <li>
            <Link
              href="/central-vendedor"
              className="text-lg font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Meu Perfil
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
