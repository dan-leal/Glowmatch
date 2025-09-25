interface ModalProps {
  mostrar: boolean;
  children: React.ReactNode;
}

const Modal = ({ mostrar, children }: ModalProps) => {
  if (!mostrar) return null;

  return (
    <div className="bg-opacity-50 fixed inset-0 flex items-center justify-center bg-black">
      <div className="rounded-lg bg-white p-6 text-center text-black shadow-lg">
        {children}
      </div>
    </div>
  );
};

export default Modal;
