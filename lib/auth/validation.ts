// Regras de validação do cadastro — puras e testáveis, no mesmo espírito de
// lib/game/*. A tela só desenha; quem decide o que é válido é este módulo.
//
// O formato de username espelha a constraint profiles_username_format da
// migration 004: se mudar aqui, mude lá (senão o banco rejeita o que a tela
// aceitou).

export const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

// Deliberadamente permissivo: quem valida e-mail de verdade é o envio da
// confirmação. Aqui só barramos o que é obviamente digitação errada.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PASSWORD_MIN = 6;

export type StrengthLabel = 'fraca' | 'ok' | 'forte';

// Acentos viram a letra base antes do filtro: sem isso "joão" perderia o "ã"
// inteiro e viraria "joo", que não é o que ninguém espera digitando o próprio
// nome. O guard existe porque normalize() nem sempre está presente em runtimes
// de JS enxutos.
function stripDiacritics(s: string): string {
  return typeof s.normalize === 'function'
    ? s.normalize('NFD').replace(/[̀-ͯ]/g, '')
    : s;
}

/** Normaliza o que o usuário digita para o formato aceito pelo banco. */
export function normalizeUsername(raw: string): string {
  return stripDiacritics(raw.trim().toLowerCase())
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 20);
}

/** Devolve a mensagem de erro, ou null se estiver válido. */
export function validateUsername(raw: string): string | null {
  const v = raw.trim();
  if (!v) return 'informe um usuário';
  if (v.length < 3) return 'mínimo 3 caracteres';
  if (v.length > 20) return 'máximo 20 caracteres';
  if (!USERNAME_RE.test(v)) return 'use apenas a-z, 0-9 e _';
  return null;
}

export function validateEmail(raw: string): string | null {
  const v = raw.trim();
  if (!v) return 'informe um e-mail';
  if (!EMAIL_RE.test(v)) return 'e-mail inválido';
  return null;
}

export function validatePassword(raw: string): string | null {
  if (!raw) return 'informe uma senha';
  if (raw.length < PASSWORD_MIN) return `mínimo ${PASSWORD_MIN} caracteres`;
  return null;
}

export function validateConfirm(password: string, confirm: string): string | null {
  if (!confirm) return 'repita a senha';
  if (password !== confirm) return 'as senhas não conferem';
  return null;
}

/**
 * Força da senha em 3 níveis. Conta variedade de classes de caractere e
 * comprimento — sem biblioteca, sem pontuação falsamente precisa.
 */
export function passwordStrength(raw: string): { score: 0 | 1 | 2 | 3; label: StrengthLabel } {
  if (raw.length < PASSWORD_MIN) return { score: 0, label: 'fraca' };
  let classes = 0;
  if (/[a-z]/.test(raw)) classes++;
  if (/[A-Z]/.test(raw)) classes++;
  if (/[0-9]/.test(raw)) classes++;
  if (/[^a-zA-Z0-9]/.test(raw)) classes++;

  if (raw.length >= 12 && classes >= 3) return { score: 3, label: 'forte' };
  if (raw.length >= 8 && classes >= 2) return { score: 2, label: 'ok' };
  return { score: 1, label: 'fraca' };
}
