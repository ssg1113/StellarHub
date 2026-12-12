import { baseApi } from '@/api';
import { env } from '@/config';
import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '@/features/auth/types';

interface DummyJsonLoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
  accessToken: string;
  refreshToken: string;
}

interface DummyJsonRegisterResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

function toAuthUser(
  raw: DummyJsonLoginResponse | DummyJsonRegisterResponse,
): AuthUser {
  return {
    id: raw.id,
    username: raw.username,
    email: raw.email,
    firstName: raw.firstName,
    lastName: raw.lastName,
    image: raw.image,
  };
}

export const authApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: body => ({
        url: `${env.authApiBaseUrl}/auth/login`,
        method: 'POST',
        body: {
          username: body.username,
          password: body.password,
          expiresInMins: body.expiresInMins ?? 60,
        },
      }),
      transformResponse: (response: DummyJsonLoginResponse): AuthResponse => ({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        user: toAuthUser(response),
      }),
    }),
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: body => ({
        url: `${env.authApiBaseUrl}/users/add`,
        method: 'POST',
        body,
      }),
      transformResponse: (
        response: DummyJsonRegisterResponse,
      ): AuthResponse => ({
        accessToken: '',
        refreshToken: '',
        user: toAuthUser(response),
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
