import { ChangeEvent, FC, InputHTMLAttributes } from "react";
import { cn } from "@/app/lib/cn";

interface FieldProps {
  label?: string;
  type: string;
  name: string;
  value?: string | number;
  placeholder?: string;
  className?: string;
  boxClassName?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Field: FC<FieldProps & InputHTMLAttributes<HTMLInputElement>> = ({
  label,
  type,
  name,
  value,
  placeholder,
  className = "",
  boxClassName = "",
  onChange,
  ...props
}) => {
  return (
    <div className={`flex w-full min-w-0 flex-col gap-1.5 ${boxClassName}`}>
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-semibold text-ink"
        >
          {label}
        </label>
      )}
      <input
        className={cn("form-control", className)}
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
};

export default Field;
