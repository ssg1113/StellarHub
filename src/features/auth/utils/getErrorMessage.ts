interface ErrorWithStatus {
  status: number | string;
  data?: unknown;
  error?: string;
}

interface MessagePayload {
  message?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function extractServerMessage(data: unknown): string | null {
  if (typeof data === 'string' && data.trim().length > 0) {
    return data.trim();
  }
  if (isRecord(data)) {
    const payload = data as MessagePayload;
    if (
      typeof payload.message === 'string' &&
      payload.message.trim().length > 0
    ) {
      return payload.message.trim();
    }
  }
  return null;
}

export function getErrorMessage(error: unknown): string {
  if (typeof error === 'string' && error.trim().length > 0) {
    return error.trim();
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message.trim();
  }

  if (isRecord(error) && 'status' in error) {
    const apiError = error as unknown as ErrorWithStatus;

    if (apiError.status === 'FETCH_ERROR') {
      return 'Unable to connect. Please check your internet connection and try again.';
    }

    if (apiError.status === 'TIMEOUT_ERROR') {
      return 'The request timed out. Please try again.';
    }

    if (apiError.status === 'PARSING_ERROR') {
      return 'Received an unexpected response from the server.';
    }

    if (typeof apiError.status === 'number') {
      const serverMessage = extractServerMessage(apiError.data);
      if (apiError.status >= 400 && apiError.status < 500) {
        if (serverMessage) {
          return serverMessage;
        }
        if (apiError.status === 401 || apiError.status === 403) {
          return 'Invalid credentials or unauthorized request.';
        }
        if (apiError.status === 404) {
          return 'The requested resource could not be found.';
        }
        return 'Invalid request. Please check your details and try again.';
      }

      if (apiError.status >= 500) {
        return 'The server is temporarily unavailable. Please try again later.';
      }
    }

    if (
      typeof apiError.error === 'string' &&
      apiError.error.trim().length > 0
    ) {
      return apiError.error.trim();
    }
  }

  if (isRecord(error) && typeof error.message === 'string') {
    const message = error.message.trim();
    if (message.length > 0) {
      return message;
    }
  }

  return 'Something went wrong. Please try again.';
}
