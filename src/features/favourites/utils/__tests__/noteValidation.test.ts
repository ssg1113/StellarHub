import { MAX_NOTE_LENGTH, validateNote } from '@/features/favourites/utils';

describe('validateNote', () => {
  test.each([
    [
      'valid short note',
      'Look at the solar panels',
      true,
      'Look at the solar panels',
    ],
    [
      'trimmed whitespace',
      '  Launch delayed by weather  ',
      true,
      'Launch delayed by weather',
    ],
    [
      'exact 280 chars',
      'a'.repeat(MAX_NOTE_LENGTH),
      true,
      'a'.repeat(MAX_NOTE_LENGTH),
    ],
    ['empty string', '', false, ''],
    ['whitespace only', '   \n\t  ', false, ''],
    [
      'exceeds 280 chars',
      'b'.repeat(MAX_NOTE_LENGTH + 1),
      false,
      'b'.repeat(MAX_NOTE_LENGTH + 1),
    ],
  ])('%s -> valid=%s', (_label, input, expectedValid, expectedTrimmed) => {
    // Arrange & Act
    const result = validateNote(input);

    // Assert
    expect(result.valid).toBe(expectedValid);
    expect(result.trimmed).toBe(expectedTrimmed);
    if (!expectedValid) {
      expect(result.error).toBeDefined();
    }
  });
});
