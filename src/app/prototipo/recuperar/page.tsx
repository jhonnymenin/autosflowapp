import type { Metadata } from "next";

import { Recover } from "./recover";

export const metadata: Metadata = {
  title: "Esqueci a senha",
  description: "Protótipo da recuperação de senha pelo sistema (ACE-05).",
};

export default async function RecuperarPage({
  searchParams,
}: {
  searchParams: Promise<{ etapa?: string | string[] }>;
}) {
  const { etapa } = await searchParams;
  return <Recover step={(Array.isArray(etapa) ? etapa[0] : etapa) === "nova" ? "nova" : "pedido"} />;
}
