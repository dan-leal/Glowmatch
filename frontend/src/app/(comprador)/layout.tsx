"use client";

import Navbar from "@/components/Navbar";
import CarrinhoProvider from "@/contexts/carrinho";

export default function CompradorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CarrinhoProvider>
      <Navbar />
      {children}
    </CarrinhoProvider>
  );
}
