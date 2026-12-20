import type { Metadata } from "next";

import { SignIn } from "./sign-in";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Protótipo do login com retorno ao ponto de origem (ACE-05).",
};

export default async function EntrarPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  return <SignIn next={Array.isArray(next) ? next[0] : next} />;
}
