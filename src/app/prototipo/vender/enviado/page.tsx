import type { Metadata } from "next";

import { RequireSession } from "../../_components/account";
import { SentConfirmation } from "../../_components/vehicle-form/sent";

export const metadata: Metadata = {
  title: "Carro enviado",
  description: "Protótipo da confirmação depois do envio do carro (VEI-07).",
};

export default async function EnviadoPage({ searchParams }: { searchParams: Promise<{ id?: string | string[] }> }) {
  const { id } = await searchParams;
  return (
    <RequireSession>
      <SentConfirmation id={Array.isArray(id) ? id[0] : id} />
    </RequireSession>
  );
}
