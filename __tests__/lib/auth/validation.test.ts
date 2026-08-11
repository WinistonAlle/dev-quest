import {
  normalizeUsername,
  validateUsername,
  validateEmail,
  validatePassword,
  validateConfirm,
  passwordStrength,
  USERNAME_RE,
} from '@/lib/auth/validation';

describe('normalizeUsername', () => {
  it('baixa a caixa e descarta o que o banco não aceita', () => {
    expect(normalizeUsername('  Winiston Alle! ')).toBe('winistonalle');
    expect(normalizeUsername('dev_2026')).toBe('dev_2026');
  });

  it('translitera acentos em vez de comer a letra', () => {
    expect(normalizeUsername('joão@dev')).toBe('joaodev');
    expect(normalizeUsername('André Ção')).toBe('andrecao');
  });

  it('corta no limite de 20 do banco', () => {
    expect(normalizeUsername('muito_longo_pra_caramba_mesmo')).toHaveLength(20);
  });

  it('sempre produz algo que passa na regex do banco (ou vazio)', () => {
    const casos = ['ABC', 'a b c', '###', 'muito_longo_pra_caramba_mesmo', 'joão', '  X1 '];
    for (const raw of casos) {
      const out = normalizeUsername(raw);
      if (out.length >= 3) expect(USERNAME_RE.test(out)).toBe(true);
    }
  });
});

describe('validateUsername', () => {
  it('aceita o formato do banco', () => {
    expect(validateUsername('dev_2026')).toBeNull();
    expect(validateUsername('abc')).toBeNull();
    expect(validateUsername('a'.repeat(20))).toBeNull();
  });

  it('rejeita fora do formato', () => {
    expect(validateUsername('')).toBe('informe um usuário');
    expect(validateUsername('ab')).toBe('mínimo 3 caracteres');
    expect(validateUsername('a'.repeat(21))).toBe('máximo 20 caracteres');
    expect(validateUsername('Dev')).toBe('use apenas a-z, 0-9 e _');
    expect(validateUsername('dev-2026')).toBe('use apenas a-z, 0-9 e _');
  });
});

describe('validateEmail', () => {
  it('aceita e-mails plausíveis', () => {
    expect(validateEmail('voce@exemplo.dev')).toBeNull();
    expect(validateEmail('a.b+tag@sub.dominio.com.br')).toBeNull();
  });

  it('barra digitação obviamente errada', () => {
    expect(validateEmail('')).toBe('informe um e-mail');
    expect(validateEmail('semarroba.dev')).toBe('e-mail inválido');
    expect(validateEmail('sem@dominio')).toBe('e-mail inválido');
    expect(validateEmail('com espaco@x.com')).toBe('e-mail inválido');
  });
});

describe('validatePassword / validateConfirm', () => {
  it('exige o mínimo de 6', () => {
    expect(validatePassword('')).toBe('informe uma senha');
    expect(validatePassword('12345')).toBe('mínimo 6 caracteres');
    expect(validatePassword('123456')).toBeNull();
  });

  it('confere a repetição', () => {
    expect(validateConfirm('123456', '')).toBe('repita a senha');
    expect(validateConfirm('123456', '123457')).toBe('as senhas não conferem');
    expect(validateConfirm('123456', '123456')).toBeNull();
  });
});

describe('passwordStrength', () => {
  it('sobe com comprimento e variedade', () => {
    expect(passwordStrength('123').score).toBe(0);
    expect(passwordStrength('abcdef').label).toBe('fraca');
    expect(passwordStrength('abcdef12').label).toBe('ok');
    expect(passwordStrength('Abcdef123456').label).toBe('forte');
  });

  it('comprimento sozinho não faz a senha forte', () => {
    expect(passwordStrength('aaaaaaaaaaaaaaaa').label).toBe('fraca');
  });
});
