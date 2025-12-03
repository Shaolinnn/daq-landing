// components/sections/HeroSection.tsx
import { Container } from "../layout/Container";
import { PrimaryButton } from "../ui/PrimaryButton";

export function HeroSection() {
  return (
    <section id="hero" className="py-16 sm:py-20">
      <Container className="space-y-8 text-center">
        <span className="inline-flex items-center rounded-full bg-slate-900/70 px-4 py-1 text-xs font-medium uppercase tracking-wide text-orange-300">
          Para concurseiros das áreas Fiscal • Tribunais • Policial • Judiciária
        </span>

        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Você estuda há meses, mas sua % de acertos continua travada?
          </h1>
          <p className="text-base sm:text-lg text-slate-200">
            O problema não é a sua dedicação. É tentar avançar só com PDF e vídeo,
            sem usar as{" "}
            <span className="font-semibold text-orange-300">
              questões da banca
            </span>{" "}
            como centro do estudo.
          </p>
          <p className="text-sm sm:text-base text-slate-300">
            Existe uma forma de organizar seu estudo direto nas questões, usando o TEC Concursos como base,
            pra aumentar sua % de acertos e parar de estudar no escuro.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center sm:gap-4 text-xs sm:text-sm text-slate-200">
          <span className="rounded-full bg-slate-900/80 px-4 py-1">
            ✅ Baseado no <span className="font-semibold">TEC Concursos</span>
          </span>
          <span className="rounded-full bg-slate-900/80 px-4 py-1">
            ✅ Criado por{" "}
            <span className="font-semibold">
              Auditora Fiscal aprovada estudando por questões
            </span>
          </span>
          <span className="rounded-full bg-slate-900/80 px-4 py-1">
            ✅ Método aplicado por{" "}
            <span className="font-semibold">centenas de concurseiros</span>
          </span>
        </div>

        <div className="space-y-2">
          <PrimaryButton href="#oferta">
            Quero entender como esse método funciona
          </PrimaryButton>
          <p className="text-xs text-slate-400">
            Sem promessa milagrosa. Só método, dados e consistência.
          </p>
        </div>
      </Container>
    </section>
  );
}