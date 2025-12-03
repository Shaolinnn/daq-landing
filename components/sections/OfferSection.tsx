// components/sections/OfferSection.tsx
import { Container } from "../layout/Container";
import { PrimaryButton } from "../ui/PrimaryButton";

export function OfferSection() {
  return (
    <section id="oferta" className="py-16">
      <Container className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          O que você recebe ao entrar no DAQ Essencial – Método SPQ
        </h2>
        <ul className="space-y-3 text-sm sm:text-base text-slate-200">
          <li>• 1 ano de acesso ao curso completo do Método SPQ.</li>
          <li>• Acesso imediato após a confirmação do pagamento.</li>
          <li>• Aulas práticas mostrando como usar o TEC Concursos na prática, com lógica de banca.</li>
          <li>• Passo a passo para organizar cadernos, rotina de questões e revisões.</li>
          <li>• Uso de IA para potencializar estudo por questões e discursivas.</li>
          <li>• Comunidade de alunos para troca de dúvidas e constância.</li>
          <li>• Suporte para dúvidas sobre o método e sua aplicação.</li>
          <li>• Cupom de 20% de desconto no TEC Concursos como bônus especial.</li>
        </ul>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5 space-y-3 text-sm sm:text-base text-slate-100">
            <p className="font-semibold text-orange-300">Investimento</p>
            <p>
              R$ <span className="text-2xl font-bold">497,00</span> à vista
            </p>
            <p>
              ou <span className="font-semibold">12x de R$ 51,40</span> no cartão.
            </p>
          </div>

          <div className="rounded-xl bg-slate-900/70 p-4 sm:p-5 space-y-3 text-sm sm:text-base text-slate-100">
            <p className="font-semibold text-orange-300">Garantia de 7 dias</p>
            <p>
              Você tem <span className="font-semibold">7 dias completos</span> para entrar, assistir às primeiras aulas,
              montar seus cadernos no TEC e aplicar o método.
            </p>
            <p>
              Se nesse período você sentir que não é o que você precisa agora,
              é só pedir o cancelamento dentro do prazo e o valor é devolvido, conforme as regras da plataforma.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <PrimaryButton href="https://seu-link-de-checkout-aqui.com">
            Quero organizar meu estudo por questões
          </PrimaryButton>
          <p className="text-xs text-slate-400">
            Acesso imediato • 1 ano de acesso • Garantia de 7 dias
          </p>
        </div>
      </Container>
    </section>
  );
}