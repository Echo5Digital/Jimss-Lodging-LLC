import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-[#C9A96E]",
    "text-[#1C1C1C]",
    "border border-[#C9A96E]",
    "shadow-[0_4px_12px_rgba(201,169,110,0.35)]",
    "hover:bg-[#b8924f]",
    "hover:border-[#b8924f]",
    "hover:shadow-[0_6px_18px_rgba(201,169,110,0.45)]",
    "active:shadow-[0_2px_6px_rgba(201,169,110,0.3)]",
    "active:translate-y-[1px]",
  ].join(" "),

  secondary: [
    "bg-[#2D4A35]",
    "text-[#F5F0E8]",
    "border border-[#2D4A35]",
    "shadow-[0_4px_12px_rgba(45,74,53,0.3)]",
    "hover:bg-[#1f3426]",
    "hover:border-[#1f3426]",
    "hover:shadow-[0_6px_18px_rgba(45,74,53,0.4)]",
    "active:shadow-[0_2px_6px_rgba(45,74,53,0.25)]",
    "active:translate-y-[1px]",
  ].join(" "),

  outline: [
    "bg-transparent",
    "text-[#C9A96E]",
    "border border-[#C9A96E]",
    "shadow-none",
    "hover:bg-[#C9A96E]",
    "hover:text-[#1C1C1C]",
    "hover:shadow-[0_4px_12px_rgba(201,169,110,0.3)]",
    "active:translate-y-[1px]",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-[0.65rem]",
  md: "px-8 py-3 text-[0.7rem]",
  lg: "px-12 py-4 text-[0.75rem]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className = "",
      disabled,
      ...rest
    },
    ref
  ) => {
    const baseStyles = [
      "inline-flex items-center justify-center gap-2",
      "font-['Jost']",
      "font-medium",
      "tracking-widest",
      "uppercase",
      "rounded-[0.25rem]",
      "transition-all duration-200 ease-in-out",
      "cursor-pointer",
      "select-none",
      "focus:outline-none",
      "focus-visible:ring-2 focus-visible:ring-[#C9A96E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E8]",
      fullWidth ? "w-full" : "w-auto",
      disabled
        ? "opacity-40 cursor-not-allowed pointer-events-none shadow-none"
        : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...rest}
      >
        {leftIcon && (
          <span className="flex items-center shrink-0">{leftIcon}</span>
        )}
        <span className="leading-none">{children}</span>
        {rightIcon && (
          <span className="flex items-center shrink-0">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;