import Config from 'react-native-config';

const DEFAULT_AUTH_API_BASE_URL = 'https://dummyjson.com';
const DEFAULT_ARTICLES_API_BASE_URL = 'https://api.spaceflightnewsapi.net/v4';
const DEFAULT_API_TIMEOUT_MS = 10000;

function parseTimeoutMs(rawTimeout: string | undefined): number {
  if (!rawTimeout) {
    return DEFAULT_API_TIMEOUT_MS;
  }

  const parsed = Number(rawTimeout);
  return Number.isFinite(parsed) && parsed > 0
    ? parsed
    : DEFAULT_API_TIMEOUT_MS;
}

export interface AppEnv {
  authApiBaseUrl: string;
  articlesApiBaseUrl: string;
  apiTimeoutMs: number;
}

export const env: AppEnv = {
  authApiBaseUrl: Config.AUTH_API_BASE_URL || DEFAULT_AUTH_API_BASE_URL,
  articlesApiBaseUrl:
    Config.ARTICLES_API_BASE_URL || DEFAULT_ARTICLES_API_BASE_URL,
  apiTimeoutMs: parseTimeoutMs(Config.API_TIMEOUT_MS),
};
