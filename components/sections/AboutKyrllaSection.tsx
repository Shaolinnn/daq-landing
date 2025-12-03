// components/sections/AboutKyrllaSection.tsx
import { Container } from "../layout/Container";

export function AboutKyrllaSection() {
  return (
    <section id="sobre-kyrlla" className="py-16">
      <Container className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Quem está por trás do Método SPQ
        </h2>

        <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5 space-y-4 text-sm sm:text-base text-slate-100">
          <p className="font-semibold text-orange-300">
            Kyrlla Pattyelly – Auditora Fiscal e criadora do Método SPQ
          </p>
          <p>
            Antes de ser aprovada, a Kyrlla viveu exatamente o que você talvez viva hoje:
            editais gigantes, PDFs infinitos, sensação de estar sempre atrasada e ciclos de estudo
            que não se convertiam em resultado na prova.
          </p>
          <p>
            A virada de chave veio quando ela decidiu colocar a{" "}
            <span className="font-semibold">prova no centro do estudo</span>,
            usando as <span className="font-semibold">questões como ponto de partida</span>
            e não como “teste de fim de semana”.
          </p>
          <p>
            Esse processo, testado na própria preparação até a aprovação na área Fiscal,
            deu origem ao que hoje chamamos de{" "}
            <span className="font-semibold">Método SPQ</span> – o mesmo que ela ensina dentro do DAQ Essencial
            e que vem sendo aplicado por centenas de concurseiros em diferentes áreas.
          </p>
          <p className="text-slate-300">
            Não é teoria genérica. É um método que nasceu da prática, foi lapidado em concursos reais
            e hoje é ensinado com responsabilidade.
          </p>
        </div>
      </Container>
    </section>
  );
}