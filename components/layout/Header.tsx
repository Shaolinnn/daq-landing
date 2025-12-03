// components/layout/Header.tsx
import Link from "next/link";
import { Container } from "./Container";
import { PrimaryButton } from "../ui/PrimaryButton";

export function Header() {
  return (
    <header className="border-b border-slate-800/60 bg-slate-950/90 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link
          href="#hero"
          className="text-sm sm:text-base font-semibold text-slate-50"
        >
          <span className="text-orange-400">DAQ</span> Essencial
          <span className="hidden sm:inline"> • Método SPQ</span>
        </Link>

        <div className="hidden sm:block">
          <PrimaryButton href="#oferta">
            Quero organizar meu estudo
          </PrimaryButton>
        </div>
      </Container>
    </header>
  );
}