/** Monta o telefone completo, ex.: ("55", "11 97191-9069") -> "+55 11 97191-9069". */
export function buildPhone(dial: string, number: string): string {
  const cleaned = number.trim();
  if (!cleaned) return '';
  return dial ? `+${dial} ${cleaned}` : cleaned;
}

/** Quantidade de dígitos do telefone completo. Aceita de 10 a 15 (padrão E.164). */
export function phoneDigitsValid(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}
