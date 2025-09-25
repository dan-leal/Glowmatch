"use client";

import { ToastContainer } from "react-toastify";
import AutenticacaoProvider from "../contexts/autenticacao";
import ReactQueryProvider from "../contexts/reactQueryProvider";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <ReactQueryProvider>
          <AutenticacaoProvider>
            {children}
            <ToastContainer position="bottom-right" />
          </AutenticacaoProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
