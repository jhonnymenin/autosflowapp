import type { Metadata } from "next";

import { Welcome } from "./welcome";

export const metadata: Metadata = {
  title: "Boas-vindas",
  description: "Protótipo da tela de boas-vindas depois do cadastro (ACE-04).",
};

export default function BoasVindasPage() {
  return <Welcome />;
}
