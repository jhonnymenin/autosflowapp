/**
 * Protótipo — regras de formulário do pacote 03, num lugar só.
 *
 * ACE-01: dígitos verificadores de CPF e CNPJ, telefone com DDD e UMA regra
 * de senha, a mesma no cadastro, no login e na troca de senha. No produto, o
 * servidor confere tudo de novo.
 */

export const PASSWORD_RULE = "Mínimo de 8 caracteres, com letras e números.";

export const onlyDigits = (value: string) => value.replace(/\D/g, "");

export function isValidCPF(value: string): boolean {
  const v = onlyDigits(value);
  if (v.length !== 11 || /^(\d)\1+$/.test(v)) return false;
  const digit = (n: number) => {
    let sum = 0;
    for (let i = 0; i < n; i++) sum += Number(v[i]) * (n + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return digit(9) === Number(v[9]) && digit(10) === Number(v[10]);
}

export function isValidCNPJ(value: string): boolean {
  const v = onlyDigits(value);
  if (v.length !== 14 || /^(\d)\1+$/.test(v)) return false;
  const digit = (n: number) => {
    let sum = 0;
    let weight = n - 7;
    for (let i = 0; i < n; i++) {
      sum += Number(v[i]) * weight--;
      if (weight < 2) weight = 9;
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return digit(12) === Number(v[12]) && digit(13) === Number(v[13]);
}

/** DDDs válidos no Brasil. */
const DDD = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49,
  51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92,
  93, 94, 95, 96, 97, 98, 99,
]);

export function isValidPhone(value: string): boolean {
  const v = onlyDigits(value);
  if (v.length !== 10 && v.length !== 11) return false;
  if (!DDD.has(Number(v.slice(0, 2)))) return false;
  return v.length === 10 || v[2] === "9";
}

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const isValidPassword = (value: string) => value.length >= 8 && /[a-zA-Z]/.test(value) && /\d/.test(value);

/** Placa antiga (ABC1234) ou Mercosul (ABC1D23). */
export const isValidPlate = (value: string) => /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(value.toUpperCase().replace(/[^A-Z0-9]/g, ""));

/* ---- Máscaras -------------------------------------------------------- */

export function maskCPF(value: string): string {
  const v = onlyDigits(value).slice(0, 11);
  return v
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

export function maskCNPJ(value: string): string {
  const v = onlyDigits(value).slice(0, 14);
  return v
    .replace(/(\d{2})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

export function maskPhone(value: string): string {
  const v = onlyDigits(value).slice(0, 11);
  if (v.length <= 2) return v ? `(${v}` : "";
  if (v.length <= 6) return `(${v.slice(0, 2)}) ${v.slice(2)}`;
  if (v.length <= 10) return `(${v.slice(0, 2)}) ${v.slice(2, 6)}-${v.slice(6)}`;
  return `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
}

export const maskThousands = (value: string) => onlyDigits(value).replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const maskCEP = (value: string) => onlyDigits(value).slice(0, 8).replace(/(\d{5})(\d)/, "$1-$2");

/** ACE-04: documento sempre mascarado na tela. */
export function maskDocForDisplay(doc: string): string {
  const v = onlyDigits(doc);
  if (v.length === 11) return `***.${v.slice(3, 6)}.***-**`;
  if (v.length === 14) return `**.${v.slice(2, 5)}.***/****-**`;
  return "***";
}
