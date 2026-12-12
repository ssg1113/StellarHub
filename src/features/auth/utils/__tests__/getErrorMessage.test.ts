import { getErrorMessage } from '@/features/auth/utils';

describe('getErrorMessage', () => {
  test.each([
    [
      'FETCH_ERROR',
      { status: 'FETCH_ERROR', error: 'TypeError: Network request failed' },
      'Unable to connect. Please check your internet connection and try again.',
    ],
    [
      'TIMEOUT_ERROR',
      { status: 'TIMEOUT_ERROR', error: 'Aborted' },
      'The request timed out. Please try again.',
    ],
    [
      'PARSING_ERROR',
      {
        status: 'PARSING_ERROR',
        originalStatus: 200,
        data: '',
        error: 'SyntaxError',
      },
      'Received an unexpected response from the server.',
    ],
    [
      '400 with API message',
      { status: 400, data: { message: 'Invalid credentials' } },
      'Invalid credentials',
    ],
    [
      '401 without message',
      { status: 401, data: {} },
      'Invalid credentials or unauthorized request.',
    ],
    [
      '404 without message',
      { status: 404, data: {} },
      'The requested resource could not be found.',
    ],
    [
      '500 server error',
      { status: 500, data: { message: 'Internal failure' } },
      'The server is temporarily unavailable. Please try again later.',
    ],
    ['Error instance', new Error('Keychain locked'), 'Keychain locked'],
    ['unknown fallback', null, 'Something went wrong. Please try again.'],
  ])('maps %s to friendly text', (_label, input, expected) => {
    // Arrange & Act
    const actual = getErrorMessage(input);

    // Assert
    expect(actual).toBe(expected);
  });
});
