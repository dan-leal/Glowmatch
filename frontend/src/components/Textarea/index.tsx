"use client";

interface TextareaProps extends React.ComponentPropsWithoutRef<"textarea"> {
  label: string;
  placeholder?: string;
}

const Textarea = ({ label, placeholder = "", ...props }: TextareaProps) => {
  return (
    <>
      <label className="mb-1 text-sm text-black">{label}</label>
      <textarea
        className="mb-1 rounded-md border border-black p-2 text-sm text-black placeholder:text-sm focus:border-rose-600 focus:outline-hidden"
        placeholder={placeholder}
        {...props}
      ></textarea>
    </>
  );
};

export default Textarea;
