interface SelectInputProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  placeholder?: string;
  mensagemErro?: string;
  opcoes: { opcao: string; valor: string | number }[];
}

const SelectInput = ({
  label,
  mensagemErro,
  opcoes,
  ...props
}: SelectInputProps) => {
  return (
    <div className="w-auto">
      <label className="mb-1 text-sm text-black">{label}</label>
      <select
        className="mb-1 w-full rounded-md border border-black p-2 text-sm text-black focus:border-rose-600 focus:outline-hidden"
        {...props}
      >
        {opcoes?.map(({ opcao, valor }, index: number) => (
          <option key={index} value={valor}>
            {opcao}
          </option>
        ))}
      </select>
      {mensagemErro && <p className="text-error">{mensagemErro}</p>}
    </div>
  );
};

export default SelectInput;
