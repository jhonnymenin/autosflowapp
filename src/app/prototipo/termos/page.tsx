import type { Metadata } from "next";

import { LegalPage, type LegalSection } from "../_components/access/legal-page";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Estrutura provisória dos Termos de Uso (ACE-03). O texto final vem do jurídico.",
};

const sections: LegalSection[] = [
  { id: "quem-somos", title: "Quem somos", about: "Quem é a AutosFlow, o que fazemos e como falar com a gente." },
  { id: "conta", title: "Sua conta", about: "Quem pode criar conta, o que você precisa manter certo e como cuidar da senha." },
  { id: "cadastro-do-carro", title: "Cadastro do carro e vistoria", about: "O que você informa sobre o carro e como funciona a vistoria." },
  { id: "anuncio-e-venda", title: "Anúncio e venda", about: "Como o anúncio vai ao ar, quem negocia e como a venda é fechada." },
  { id: "valores", title: "Valores e pagamento", about: "O que é cobrado, quando e como você recebe pela venda." },
  { id: "responsabilidades", title: "Responsabilidades", about: "O que cabe a você e o que cabe à AutosFlow em cada etapa." },
  { id: "encerramento", title: "Cancelamento e encerramento da conta", about: "Como desistir da venda ou encerrar a conta, e o que acontece depois." },
  { id: "mudancas", title: "Mudanças nestes termos", about: "Como avisamos quando o texto muda e quando pedimos um aceite novo." },
];

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      intro="As regras para usar a AutosFlow como quem vende um carro. Quem só quer comprar não precisa de conta."
      sections={sections}
      other={{ href: "/prototipo/privacidade", label: "Ler a Política de Privacidade" }}
    />
  );
}
