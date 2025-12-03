// components/sections/HowApplySection.tsx
import { Container } from "../layout/Container";
import { PrimaryButton } from "../ui/PrimaryButton";

export function HowApplySection() {
  return (
    <section id="como-aplicar" className="py-16">
      <Container className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Como aplicar o estudo por questões na prática sem se perder no TEC Concursos
        </h2>
        <p className="text-sm sm:text-base text-slate-200">
          Uma coisa é entender a lógica do estudo por questões.
          Outra é conseguir aplicar isso sozinho, no meio de filtros, cadernos, estatísticas e rotina apertada.
        </p>
        <p className="text-sm sm:text-base text-slate-200">
          É aqui que entra o{" "}
          <span className="font-semibold">DAQ Essencial – Método SPQ</span>:
        </p>
        <ul className="space-y-3 text-sm sm:text-base text-slate-200">
          <li>
            • Curso online completo que mostra, passo a passo, como estudar por questões usando o Método SPQ.
          </li>
          <li>
            • Focado em usar o{" "}
            <span className="font-semibold">TEC Concursos</span> com lógica de banca.
          </li>
          <li>
            • Pensado para o concurseiro ocupado, com pouco tempo por dia.
          </li>
        </ul>

        <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5 text-sm sm:text-base text-slate-100 space-y-3">
          <p className="font-semibold">Na prática, como o DAQ Essencial te guia:</p>
          <ul className="space-y-2 list-disc list-inside">
            <li>
              <span className="font-semibold">Primeira semana:</span> entender o método, montar cadernos no TEC
              e organizar a rotina mínima de estudo por questões.
            </li>
            <li>
              <span className="font-semibold">Próximas semanas:</span> ciclo de estudo ativo
              (questão → correção → aprendizado), revisões inteligentes e acompanhamento das estatísticas.
            </li>
            <li>
              <span className="font-semibold">A cada ciclo (ex.: 15 dias):</span> análise dos números,
              identificação de pontos fracos e ajustes no plano em cima de dados reais.
            </li>
          </ul>
        </div>

        <PrimaryButton href="#oferta">
          Quero ver como funciona o DAQ Essencial na prática
        </PrimaryButton>
      </Container>
    </section>
  );
}