import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { env } from '@/config';

interface StateWithOptionalAuth {
  auth?: {
    token?: string | null;
  };
}

const PUBLIC_ENDPOINTS = new Set(['getArticles', 'getArticleById']);

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: env.articlesApiBaseUrl,
    timeout: env.apiTimeoutMs,
    prepareHeaders: (headers, { getState, endpoint }) => {
      if (PUBLIC_ENDPOINTS.has(endpoint)) {
        return headers;
      }

      const token = (getState() as StateWithOptionalAuth).auth?.token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Articles', 'Article', 'Auth'],
  endpoints: () => ({}),
});
