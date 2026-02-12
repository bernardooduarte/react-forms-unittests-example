import { loginSchema } from './login-schema';

describe('loginSchema', () => {
  it('should validate correct data', () => {
    const result = loginSchema.safeParse({
      email: 'bernardoduarte.mg@gmail.com',
      password: '123456',
    });

    expect(result.success).toBe(true);
  });

  it('should fail when email is invalid', () => {
    const result = loginSchema.safeParse({
      email: 'invalid-email',
      password: '123456',
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(result.error.format().email?._errors[0])
        .toBe('E-mail em formato inválido!');
    }
  });

  it('should fail when password is too short', () => {
    const result = loginSchema.safeParse({
      email: 'bernardoduarte.mg@gmail.com',
      password: '123',
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(result.error.format().password?._errors[0])
        .toBe('A senha precisa conter no mínimo 6 caracteres!');
    }
  });
});