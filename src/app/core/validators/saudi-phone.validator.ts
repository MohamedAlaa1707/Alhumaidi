export function normalizeSaudiPhone(value: string): string {
  let digits = value.replace(/\D/g, '');

  if (digits.startsWith('00966')) {
    digits = digits.slice(5);
  } else if (digits.startsWith('966')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return digits;
}

export function isValidSaudiPhone(value: string): boolean {
  if (!value?.trim()) {
    return false;
  }

  const normalized = normalizeSaudiPhone(value);
  return /^5[0-9]{8}$/.test(normalized);
}

export function formatSaudiPhoneLocal(value: string): string {
  const normalized = normalizeSaudiPhone(value);
  return normalized.length === 9 ? `0${normalized}` : value.trim();
}
