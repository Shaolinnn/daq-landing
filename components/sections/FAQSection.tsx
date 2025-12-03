// components/sections/FAQSection.tsx
import { Container } from "../layout/Container";
import { FAQItem } from "../ui/FAQItem";
import { PrimaryButton } from "../ui/PrimaryButton";

export function FAQSection() {
  return (
    <section id="faq" className="py-16">
      <Container className="space-y-8">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Perguntas frequentes de quem está conhecendo o DAQ Essencial agora
        </h2>

        <div className="space-y-4">
          <FAQItem
            question="Serve para o meu concurso / área (Fiscal, Tribunais, Policial, Judiciária)?"
            answer={
              <>
                <p>
                  Sim. O Método SPQ te ensina a estudar por questões de forma estratégica, usando o TEC Concursos como base,
                  em qualquer área em que você tenha um site de questões com boa base de dados.
                </p>
                <p>
                  Dentro do curso, você aprende a adaptar o método para a sua área e sua banca.
                </p>
              </>
            }
          />

          <FAQItem
            question="Preciso ter muita base teórica antes de aplicar o método?"
            answer={
              <>
                <p>
                  Não. O SPQ foi pensado para quem está começando ou recomeçando e também para quem já estudou muita teoria,
                  mas não consegue transformar isso em acerto na prova.
                </p>
                <p>
                  Você vai aprender a organizar teoria e questões juntos, usando as questões como norte.
                </p>
              </>
            }
          />

          <FAQItem
            question="Preciso assinar o TEC Concursos? Como funciona o cupom de 20%?"
            answer={
              <>
                <p>
                  O TEC é a base principal do método dentro do DAQ Essencial, então é fortemente recomendado.
                  Ao entrar no DAQ, você recebe um cupom de 20% de desconto para usar na assinatura,
                  sujeito às regras do próprio TEC.
                </p>
                <p>
                  Nas aulas, a Kyrlla mostra na prática como configurar filtros, montar cadernos e usar as estatísticas.
                </p>
              </>
            }
          />

          <FAQItem
            question="Quanto tempo por dia eu preciso ter para aproveitar o DAQ Essencial?"
            answer={
              <>
                <p>
                  Se você consegue organizar de 1h a 2h por dia, já consegue começar a aplicar o SPQ com consistência.
                </p>
                <p>
                  A ideia é fazer render o tempo que você já tem, sem te prender em vídeos intermináveis.
                </p>
              </>
            }
          />

          <FAQItem
            question="E se eu não conseguir aplicar ou não gostar? Como funciona a garantia de 7 dias?"
            answer={
              <>
                <p>
                  Você tem 7 dias corridos de garantia. Pode assistir às aulas, montar cadernos e testar o método.
                </p>
                <p>
                  Se não fizer sentido para o seu momento, é só solicitar o cancelamento dentro do prazo na plataforma
                  e o valor é devolvido conforme o Código de Defesa do Consumidor.
                </p>
              </>
            }
          />

          <FAQItem
            question="Posso continuar usando meu cursinho junto com o DAQ?"
            answer={
              <>
                <p>
                  Pode – e muitos alunos fazem isso. O DAQ Essencial não substitui seu cursinho;
                  ele organiza sua forma de estudar, usando teoria como apoio e as questões como centro.
                </p>
              </>
            }
          />
        </div>

        <div className="pt-4">
          <PrimaryButton href="https://seu-link-de-checkout-aqui.com">
            Quero aplicar o Método SPQ no meu concurso
          </PrimaryButton>
        </div>
      </Container>
    </section>
  );
}