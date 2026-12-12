import * as Keychain from 'react-native-keychain';
import type { AuthTokens } from '@/features/auth/types';

const TOKEN_SERVICE = 'com.stellarhub.auth.tokens';
const TOKEN_ACCOUNT = 'stellarhub_session';

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Keychain.setGenericPassword(TOKEN_ACCOUNT, JSON.stringify(tokens), {
    service: TOKEN_SERVICE,
    accessible: Keychain.ACCESSIBLE.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
  });
}

export async function loadTokens(): Promise<AuthTokens | null> {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: TOKEN_SERVICE,
    });
    if (!credentials) {
      return null;
    }

    const parsed = JSON.parse(credentials.password) as Partial<AuthTokens>;
    if (
      typeof parsed.accessToken !== 'string' ||
      parsed.accessToken.length === 0
    ) {
      return null;
    }

    return {
      accessToken: parsed.accessToken,
      refreshToken:
        typeof parsed.refreshToken === 'string' ? parsed.refreshToken : '',
    };
  } catch {
    return null;
  }
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({
    service: TOKEN_SERVICE,
  });
}
