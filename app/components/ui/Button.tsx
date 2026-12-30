import type { ComponentProps, FC, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/app/lib/cn";

type Variant = "primary" | "destructive" | "outline";

interface ButtonProps {
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: Variant;
}

export const buttonClassName = (
  variant: Variant = "primary",
  className?: string,
) =>
  cn(
    "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2",
    "rounded-sm border px-4 py-2.5 text-center text-sm font-semibold",
    "transition-colors duration-150",
    "disabled:pointer-events-none disabled:border-rule disabled:bg-paper disabled:text-ink-muted",

    variant === "primary" &&
      "border-accent bg-accent text-accent-ink hover:border-accent-hover hover:bg-accent-hover",
    variant === "destructive" &&
      "border-error bg-error-bg text-error hover:bg-error hover:text-error-bg",
    variant === "outline" &&
      "border-ink bg-surface text-ink hover:bg-ink hover:text-surface",

    className,
  );

const Button: FC<
  ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({
  onClick,
  children,
  className,
  disabled = false,
  variant = "primary",
  ...props
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={buttonClassName(variant, className)}
      {...props}
    >
      {children}
    </button>
  );
};

// A link styled as a button. Use instead of nesting <Link> inside <Button>,
// which is invalid HTML and leaves the button padding unclickable.
export const ButtonLink: FC<
  ComponentProps<typeof Link> & { variant?: Variant }
> = ({ variant = "primary", className, ...props }) => (
  <Link className={buttonClassName(variant, className)} {...props} />
);

export default Button;
