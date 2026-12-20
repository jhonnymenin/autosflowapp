import type { Metadata } from "next";

import { RequireSession } from "../_components/account";
import { VehicleWizard } from "../_components/vehicle-form/wizard";

export const metadata: Metadata = {
  title: "Cadastrar carro",
  description: "Protótipo do cadastro do carro: placa, dados, localização, revisão e envio (VEI-01 a VEI-06).",
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/**
 * VEI-01 a VEI-06. Só com e-mail confirmado (ACE-02).
 * `?placa=&km=` chega da pré-avaliação da home (FE-07) e preenche o começo.
 */
export default async function VenderPage({
  searchParams,
}: {
  searchParams: Promise<{ placa?: string | string[]; km?: string | string[] }>;
}) {
  const params = await searchParams;
  return (
    <RequireSession>
      <VehicleWizard initialPlaca={first(params.placa)} initialKm={first(params.km)} />
    </RequireSession>
  );
}
