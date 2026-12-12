import { loginSchema, registerSchema } from '@/features/auth/utils';

describe('loginSchema', () => {
  test.each([
    ['valid credentials', { username: 'emilys', password: 'emilyspass' }, true],
    ['trimmed username', { username: '  emilys  ', password: 'secret' }, true],
    ['empty username', { username: '', password: 'emilyspass' }, false],
    ['whitespace username', { username: '   ', password: 'emilyspass' }, false],
    ['empty password', { username: 'emilys', password: '' }, false],
  ])('%s -> %s', (_label, input, expectedValid) => {
    // Arrange & Act
    const result = loginSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(expectedValid);
  });
});

describe('registerSchema', () => {
  const validInput = {
    firstName: 'Emily',
    lastName: 'Johnson',
    username: 'emilys',
    email: 'emily@stellarhub.space',
    password: 'Password1',
    confirmPassword: 'Password1',
  };

  test.each([
    ['valid registration', validInput, true],
    ['missing firstName', { ...validInput, firstName: ' ' }, false],
    ['missing lastName', { ...validInput, lastName: '' }, false],
    ['short username', { ...validInput, username: 'em' }, false],
    ['invalid email', { ...validInput, email: 'not-an-email' }, false],
    [
      'short password',
      { ...validInput, password: 'Pass1', confirmPassword: 'Pass1' },
      false,
    ],
    [
      'password without number',
      {
        ...validInput,
        password: 'PasswordOnly',
        confirmPassword: 'PasswordOnly',
      },
      false,
    ],
    [
      'password without letter',
      { ...validInput, password: '12345678', confirmPassword: '12345678' },
      false,
    ],
    [
      'mismatched confirmPassword',
      { ...validInput, confirmPassword: 'Password2' },
      false,
    ],
  ])('%s -> %s', (_label, input, expectedValid) => {
    // Arrange & Act
    const result = registerSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(expectedValid);
  });
});
