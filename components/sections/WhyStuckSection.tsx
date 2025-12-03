// components/sections/WhyStuckSection.tsx
import { Container } from "../layout/Container";

export function WhyStuckSection() {
  return (
    <section id="por-que" className="py-16">
      <Container className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Por que você estuda tanto e parece que não sai do lugar?
        </h2>
        <p className="text-sm sm:text-base text-slate-200">
          Se você sente que está sempre estudando, mas sua % de acertos não acompanha o esforço,
          tem grande chance de estar preso em um ciclo comum entre concurseiros.
        </p>
        <ul className="space-y-3 text-sm sm:text-base text-slate-200">
          <li>
            • Horas em <span className="font-semibold">PDF e vídeo</span>, mas pouca prova real.
          </li>
          <li>
            • Você não sabe a{" "}
            <span className="font-semibold">% de acertos por disciplina</span> – vai “no sentimento”.
          </li>
          <li>
            • Revisões aleatórias, só porque “faz tempo que não vejo o assunto”.
          </li>
          <li>
            • Sensação de estudar o edital inteiro e, mesmo assim, errar justamente o que a banca cobra.
          </li>
          <li>
            • Resumos e teoria infinita, enquanto a prova é 100% cobrada em{" "}
            <span className="font-semibold">questões objetivas</span>.
          </li>
        </ul>
        <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5 text-sm sm:text-base text-slate-100">
          <p className="font-semibold">
            Na maioria dos casos,{" "}
            <span className="text-orange-300">
              não é falta de esforço. É falta de método.
            </span>
          </p>
          <p className="mt-2">
            A prova já te mostra o caminho: as{" "}
            <span className="font-semibold">questões</span> deveriam ser o seu mapa,
            não só um “simulado de fim de semana”.
          </p>
        </div>
      </Container>
    </section>
  );
}