"use client";

import React from "react";

// Definindo as props para o Input
interface InputPropsBase extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  placeholder?: string;
  mensagemErro?: string;
  className?: string;
}

interface InputPropsInput extends InputPropsBase {
  as?: "input";
  type?: "text" | "number" | "password" | "email"; // Tipando os tipos possíveis para input
  value?: string;
  disabled?: boolean;
}

interface InputPropsSelect extends InputPropsBase {
  as: "select";
  options?: string[]; // As opções para o select
}

type InputProps = InputPropsInput | InputPropsSelect; // Tipo unificado

const Input = ({
  label,
  placeholder = "",
  mensagemErro,
  as = "input",
  ...props
}: InputProps) => {
  if (as === "select") {
    const { options } = props as InputPropsSelect;
    // Quando for select
    return (
      <div className="w-auto">
        <label className="mb-1 text-sm text-black">{label}</label>
        <select
          className="mb-1 w-full rounded-md border border-black p-2 text-sm text-black focus:border-rose-600 focus:outline-hidden"
          {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
        >
          {options?.map((option: string, index: number) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
        {mensagemErro && <p className="text-error">{mensagemErro}</p>}
      </div>
    );
  }

  // Quando for input
  return (
    <div className="w-auto">
      <label className="mb-1 text-sm text-black">{label}</label>
      <input
        type="text"
        className="mb-1 w-full rounded-md border border-black p-2 text-sm text-black placeholder:text-sm focus:border-rose-600 focus:outline-hidden"
        placeholder={placeholder}
        {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
      />
      {mensagemErro && <p className="text-error">{mensagemErro}</p>}
    </div>
  );
};

export default Input;
