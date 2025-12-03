// components/layout/Footer.tsx
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/90">
      <Container className="py-8 text-center text-xs text-slate-500 space-y-2">
        <p>
          DAQ Essencial – Método SPQ • Não prometemos milagre. Entregamos método, clareza e responsabilidade.
        </p>
        <p>© {year} SPQ / Kyrlla Pattyelly. Todos os direitos reservados.</p>
      </Container>
    </footer>
  );
}