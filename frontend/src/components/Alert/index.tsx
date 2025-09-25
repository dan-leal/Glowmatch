"use client";

import { ReactNode } from "react";

interface AlertProps {
  children: ReactNode;
  showAlert: boolean;
}

export default function Alert({ children, showAlert }: AlertProps) {
  return (
    <div className={`${showAlert ? "block" : "hidden"} absolute top-5 right-5`}>
      <div className="max-w-md rounded-lg bg-green-500 p-4 text-center text-white shadow-lg">
        {children}
      </div>
    </div>
  );
}
