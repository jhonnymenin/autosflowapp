import type { Metadata } from "next";

import { ConfirmEmail } from "./confirm-email";

export const metadata: Metadata = {
  title: "Confirmar e-mail",
  description: "Protótipo da confirmação do e-mail por código (ACE-02).",
};

export default function ConfirmarPage() {
  return <ConfirmEmail />;
}
