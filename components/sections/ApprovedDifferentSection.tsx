// components/sections/ApprovedDifferentSection.tsx
import { Container } from "../layout/Container";

export function ApprovedDifferentSection() {
  return (
    <section id="aprovados" className="py-16">
      <Container className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          O que os aprovados fazem de diferente (e quase ninguém te conta)
        </h2>
        <p className="text-sm sm:text-base text-slate-200">
          Quem passa não é, necessariamente, quem mais estudou.
          É quem estudou{" "}
          <span className="font-semibold">do jeito certo</span>, com a prova no centro da estratégia.
        </p>
        <ul className="space-y-3 text-sm sm:text-base text-slate-200">
          <li>
            • Estudam{" "}
            <span className="font-semibold">a partir das questões</span>, com foco na lógica da banca.
          </li>
          <li>
            • Sabem a própria{" "}
            <span className="font-semibold">% de acertos</span> em cada disciplina e assunto.
          </li>
          <li>
            • Ajustam o plano com base em{" "}
            <span className="font-semibold">estatísticas reais</span>, não em achismo.
          </li>
          <li>
            • Transformam cada questão em uma{" "}
            <span className="font-semibold">mini aula</span>.
          </li>
          <li>
            • Usam o site de questões como{" "}
            <span className="font-semibold">painel de controle</span>.
          </li>
        </ul>

        <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5 text-sm sm:text-base text-slate-100 space-y-3">
          <p className="font-semibold">
            Na prática, como funciona o estudo por questões com o Método SPQ:
          </p>
          <ol className="space-y-2 list-decimal list-inside">
            <li>
              <span className="font-semibold">Organizar o edital com inteligência:</span>{" "}
              entender área, banca e prioridades.
            </li>
            <li>
              <span className="font-semibold">
                Selecionar questões certas no TEC Concursos:
              </span>{" "}
              cadernos estratégicos em vez de filtros aleatórios.
            </li>
            <li>
              <span className="font-semibold">Estudar ativo pela questão:</span>{" "}
              questão → correção → aprendizado → teoria pontual.
            </li>
            <li>
              <span className="font-semibold">Revisar de forma estratégica:</span>{" "}
              guiado por erros, recorrência e estatísticas.
            </li>
          </ol>
        </div>
      </Container>
    </section>
  );
}