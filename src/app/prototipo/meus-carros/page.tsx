import type { Metadata } from "next";

import { RequireSession } from "../_components/account";
import { MyCars } from "../_components/vehicle-form/my-cars";

export const metadata: Metadata = {
  title: "Meus carros",
  description: "Protótipo de Meus carros e Vistorias, com a mesma história nas duas abas (VEI-07).",
};

export default function MeusCarrosPage() {
  return (
    <RequireSession>
      <MyCars />
    </RequireSession>
  );
}
