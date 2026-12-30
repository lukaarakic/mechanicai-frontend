import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/app/lib/cn";

type FormMessageProps = {
  error?: string | null;
  success?: string | null;
  className?: string;
  id?: string;
};

const FormMessage = ({ error, success, className, id }: FormMessageProps) => {
  const message = error || success;
  if (!message) return null;
  const Icon = error ? CircleAlert : CircleCheck;

  return (
    <p
      id={id}
      role={error ? "alert" : "status"}
      className={cn(
        "mt-1 flex items-start gap-2 rounded-sm px-3 py-2 text-sm wrap-anywhere",
        error ? "bg-error-bg text-error" : "bg-success-bg text-success",
        className,
      )}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </p>
  );
};

export default FormMessage;
