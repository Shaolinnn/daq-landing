// components/sections/SocialProofSection.tsx
import { Container } from "../layout/Container";

export function SocialProofSection() {
  return (
    <section id="prova-social" className="py-16">
      <Container className="space-y-8">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          E quem aplica esse método… o que sente na prática?
        </h2>

        <div className="grid gap-6 md:grid-cols-3 text-sm sm:text-base">
          <div className="rounded-xl bg-slate-900/70 p-4 space-y-2">
            <p className="text-xs font-semibold text-orange-300 uppercase tracking-wide">
              Lucas – Área Fiscal
            </p>
            <p className="text-slate-100">
              Estudava há 3 anos, sempre entre{" "}
              <span className="font-semibold">50–55% de acertos</span>.
              Travava na hora da prova.
            </p>
            <p className="text-slate-200">
              Ao aplicar o estudo por questões com lógica de banca,
              organizou cadernos no TEC, enxergou os pontos fracos e subiu para
              <span className="font-semibold"> mais de 70% de acertos</span> em simulados da área.
            </p>
            <p className="text-xs text-slate-400">
              “Pela primeira vez eu via minha evolução nos números, não só na sensação.”
            </p>
          </div>

          <div className="rounded-xl bg-slate-900/70 p-4 space-y-2">
            <p className="text-xs font-semibold text-orange-300 uppercase tracking-wide">
              Ana – Tribunais/Controle
            </p>
            <p className="text-slate-100">
              Vivia se sentindo perdida no edital: “parece que sempre tem mais coisa pra estudar”.
            </p>
            <p className="text-slate-200">
              Com o método, focando na banca e nas questões mais cobradas,
              reduziu volume de teoria e passou a revisar com base nos erros.
            </p>
            <p className="text-xs text-slate-400">
              Resultado: menos ansiedade, mais clareza sobre o que realmente cai.
            </p>
          </div>

          <div className="rounded-xl bg-slate-900/70 p-4 space-y-2">
            <p className="text-xs font-semibold text-orange-300 uppercase tracking-wide">
              Rafael – Área Policial
            </p>
            <p className="text-slate-100">
              Com rotina em escala, não conseguia maratonar PDF.
            </p>
            <p className="text-slate-200">
              Ao organizar o estudo direto no TEC, com sessões curtas de questões + revisão,
              manteve constância e viu a % de acertos subir pouco a pouco.
            </p>
            <p className="text-xs text-slate-400">
              “Hoje eu sei exatamente o que fazer com o tempo que tenho.”
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-400">
          Os resultados variam de pessoa para pessoa. O ponto em comum é o uso consistente do método e das questões como centro do estudo.
        </p>
      </Container>
    </section>
  );
}