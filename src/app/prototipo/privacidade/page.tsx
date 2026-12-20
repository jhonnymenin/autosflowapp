import type { Metadata } from "next";

import { LegalPage, type LegalSection } from "../_components/access/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Estrutura provisória da Política de Privacidade (ACE-03). O texto final vem do jurídico.",
};

const sections: LegalSection[] = [
  { id: "dados", title: "Que dados coletamos", about: "Os dados da conta, do carro e de uso do site, e de onde vem cada um." },
  { id: "uso", title: "Para que usamos", about: "Para que serve cada dado e a base legal de cada uso, conforme a LGPD." },
  { id: "compartilhamento", title: "Com quem compartilhamos", about: "Quais parceiros recebem dados, por quê e com que cuidado." },
  { id: "prazo", title: "Por quanto tempo guardamos", about: "O prazo de cada tipo de dado e o que acontece quando ele acaba." },
  { id: "direitos", title: "Seus direitos", about: "Como ver, corrigir, levar ou apagar seus dados, e como pedir." },
  { id: "seguranca", title: "Segurança", about: "Como protegemos os dados, por exemplo mostrando o CPF ou o CNPJ só em parte." },
  { id: "cookies", title: "Cookies", about: "Quais cookies usamos, para quê e como recusar os que não são essenciais." },
  { id: "contato", title: "Encarregado e contato", about: "Quem cuida dos seus dados na AutosFlow e como falar com essa pessoa." },
  { id: "mudancas", title: "Mudanças nesta política", about: "Como avisamos quando a política muda e quando pedimos um aceite novo." },
];

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      intro="Como a AutosFlow cuida dos seus dados: o que coleta, para quê, por quanto tempo e como você controla isso."
      sections={sections}
      other={{ href: "/prototipo/termos", label: "Ler os Termos de Uso" }}
    />
  );
}
