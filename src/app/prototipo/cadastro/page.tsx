import type { Metadata } from "next";

import { SignUp } from "./sign-up";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Protótipo do cadastro de quem vende (ACE-01 e ACE-03).",
};

export default function CadastroPage() {
  return <SignUp />;
}
