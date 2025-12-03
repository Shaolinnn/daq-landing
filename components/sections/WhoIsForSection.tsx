// components/sections/WhoIsForSection.tsx
import { Container } from "../layout/Container";

export function WhoIsForSection() {
  return (
    <section id="para-quem" className="py-16">
      <Container className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Pra quem o DAQ Essencial faz sentido (e pra quem não faz)
        </h2>
        <p className="text-sm sm:text-base text-slate-200">
          Falar a verdade também é filtrar. O DAQ Essencial não é pra todo mundo – e isso é intencional.
        </p>

        <div className="grid gap-6 md:grid-cols-2 text-sm sm:text-base">
          <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5">
            <h3 className="mb-3 text-lg font-semibold text-orange-300">
              Pra quem é
            </h3>
            <ul className="space-y-2 text-slate-100">
              <li>
                • Quem já estuda há algum tempo, mas sente que está travado nos mesmos percentuais.
              </li>
              <li>
                • Quem está cansado de PDF/vídeo infinito e quer ver resultado em questões reais.
              </li>
              <li>
                • Quem está disposto a aplicar um método de forma consistente, mesmo nos dias cansativos.
              </li>
              <li>
                • Quem quer usar o TEC Concursos como aliado estratégico, não como caos.
              </li>
              <li>
                • Concurseiros das áreas Fiscal, Tribunais/Controle, Policial e Judiciária.
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5">
            <h3 className="mb-3 text-lg font-semibold text-slate-200">
              Pra quem não é
            </h3>
            <ul className="space-y-2 text-slate-100">
              <li>• Quem busca promessa de aprovação rápida sem esforço.</li>
              <li>• Quem não quer mexer em nada na rotina e espera um resultado diferente.</li>
              <li>• Quem não suporta a ideia de estudar por questões.</li>
              <li>• Quem quer um “teste mágico” sem compromisso com o médio/longo prazo.</li>
            </ul>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-200">
          Se você está disposto a alinhar{" "}
          <span className="font-semibold">método certo + consistência</span>,
          o DAQ Essencial foi construído pensando em você.
        </p>
      </Container>
    </section>
  );
}