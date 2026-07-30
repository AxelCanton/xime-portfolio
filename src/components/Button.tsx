import type { AnchorHTMLAttributes, FC, ReactNode } from "react";

type ButtonVariant = "primary" | "outline";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  icon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#ff7547] border-[0.5px] border-[#d9d9d9] text-white hover:bg-[#e8663b]",
  outline: "text-white hover:bg-white/10",
};

const Button: FC<ButtonProps> = ({
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}) => {
  return (
    <a
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-clip rounded-[60px] px-6 py-3.5 text-xl font-semibold tracking-[-0.3px] transition-colors ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon}
    </a>
  );
};

export default Button;
