"use client";

import Sidebar from "./central-vendedor/sidebar";
import Navbar from "@/components/Navbar"; 
export default function VendedorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
     <Navbar />
      <Sidebar />
      {children}
    </>
  );
}
