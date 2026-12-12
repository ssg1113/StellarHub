export const MAX_NOTE_LENGTH = 280;

export interface NoteValidationResult {
  valid: boolean;
  trimmed: string;
  error?: string;
}

export function validateNote(rawNote: string): NoteValidationResult {
  const trimmed = rawNote.trim();

  if (trimmed.length === 0) {
    return {
      valid: false,
      trimmed,
      error: 'Note cannot be empty.',
    };
  }

  if (trimmed.length > MAX_NOTE_LENGTH) {
    return {
      valid: false,
      trimmed,
      error: `Note must be ${MAX_NOTE_LENGTH} characters or fewer.`,
    };
  }

  return {
    valid: true,
    trimmed,
  };
}
