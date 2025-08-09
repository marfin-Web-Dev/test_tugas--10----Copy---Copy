type ButtPagiProps = {
  text: string;
  className: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled: boolean;
};

export default function ButtonPagination({
  text,
  className = " ",
  disabled,
  onClick,
}: ButtPagiProps) {
  return (
    <button
      onClick={onClick}
      className={`transition p-2 w-40 rounded text-white
        ${
          disabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-stone-700 hover:bg-teal-600"
        }
        ${className}`}
      disabled={disabled}
    >
      {text}
    </button>
  );
}
