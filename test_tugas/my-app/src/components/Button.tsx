type ButtonProps = {
  text: string;
  type: "submit" | "button";
};

export default function Button({ text, type }: ButtonProps) {
  return (
    <button
      type={type}
      className="w-full text-white bg-teal-600 hover:bg-teal-900 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
    >
      {text}
    </button>
  );
}
