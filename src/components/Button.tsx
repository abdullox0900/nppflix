import Link from "next/link";
import type React from "react";

type ButtonVariant = "filled" | "outline";

type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
};

export default function Button({
  children,
  variant = "filled",
  href,
  onClick,
  className,
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-[10px] px-5 py-3 text-[16px] leading-none transition-colors";

  const styles =
    variant === "outline"
      ? "border border-[#E65910] bg-transparent text-[#E65910] hover:bg-[#E65910]/10"
      : "bg-[#E65910] text-white hover:bg-[#d9520e]";

  const cn = `${base} ${styles} ${className ?? ""}`;

  if (href) {
    return (
      <Link href={href} className={cn}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn}>
      {children}
    </button>
  );
}
