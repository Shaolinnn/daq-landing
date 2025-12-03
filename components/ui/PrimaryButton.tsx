// components/ui/PrimaryButton.tsx
import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "./../lib/utils";

interface PrimaryButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function PrimaryButton({ href, children, className }: PrimaryButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-lg bg-orange-500 px-8 py-3 text-sm sm:text-base font-semibold text-slate-950 shadow-lg shadow-orange-500/30 transition hover:bg-orange-400",
        className
      )}
    >
      {children}
    </Link>
  );
}