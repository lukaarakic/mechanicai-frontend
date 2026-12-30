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
    "inline-flex min-h-13 min-w-11 max-w-full cursor-pointer items-center justify-center gap-2.5",
    "rounded-sm border-2 px-6 py-3 text-center text-[1.0625rem] leading-tight font-bold wrap-anywhere",
    "transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.98]",
    "disabled:pointer-events-none disabled:border-ink-muted disabled:bg-rule disabled:text-ink",

    variant === "primary" &&
      "border-(color:--button-fill) bg-(--button-fill) text-(color:--button-text) hover:bg-(--button-text) hover:text-(color:--button-fill)",
    variant === "destructive" &&
      "border-error bg-error text-paper hover:bg-paper hover:text-error",
    variant === "outline" &&
      "border-(color:--button-outline) bg-transparent text-(color:--button-outline) hover:bg-(--button-outline) hover:text-(color:--button-text)",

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
