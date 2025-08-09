type FlexTextareaProps = {
  onChange?: (val: string) => void;
  className?: string;
  type?: string;
  id?: string;
  placeholder?: string;
  name?: string;
  value: string;
  label: string;
};

const FlexInput = ({
  onChange,
  className = "",
  type,
  id,
  placeholder = "",
  name = "",
  value,
  label,
}: FlexTextareaProps) => {
  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-black">
        {label}
      </label>
      <input
        className={className}
        type={type}
        value={value}
        name={name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange?.(e.target.value)
        }
        id={id}
        placeholder={placeholder}
      ></input>
    </div>
  );
};

export default FlexInput;
