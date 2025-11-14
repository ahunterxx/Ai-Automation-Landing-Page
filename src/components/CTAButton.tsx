import Link from "next/link";
import { ReactNode } from "react";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  icon,
}: CTAButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const variants = {
    primary:
      "bg-[#1f5bff] text-white shadow-lg shadow-blue-300/50 hover:bg-[#1a4bd8] focus-visible:outline-[#1f5bff]",
    secondary:
      "bg-white text-[#1a2653] border border-[#dfe8ff] hover:border-[#b9c8ff] focus-visible:outline-[#dfe8ff]",
  };

  return (
    <Link href={href} className={`${baseStyles} ${variants[variant]}`}>
      {icon}
      <span>{children}</span>
    </Link>
  );
}

