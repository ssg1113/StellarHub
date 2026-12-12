import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { baseApi } from '@/api';
import { authApi } from '@/features/auth/api';
import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '@/features/auth/types';
import { getErrorMessage } from '@/features/auth/utils';
import {
  clearTokens,
  clearUser,
  loadTokens,
  loadUser,
  saveTokens,
  saveUser,
} from '@/services';

export interface AuthState {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  restoring: boolean;
}

const initialState: AuthState = {
  token: null,
  user: null,
  loading: false,
  error: null,
  restoring: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest: state => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ token: string; user: AuthUser }>,
    ) => {
      state.loading = false;
      state.error = null;
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: state => {
      state.token = null;
      state.user = null;
      state.loading = false;
      state.error = null;
    },
    restoreStart: state => {
      state.restoring = true;
    },
    restoreDone: (
      state,
      action: PayloadAction<{ token: string; user: AuthUser } | null>,
    ) => {
      state.restoring = false;
      if (action.payload) {
        state.token = action.payload.token;
        state.user = action.payload.user;
      } else {
        state.token = null;
        state.user = null;
      }
    },
    clearAuthError: state => {
      state.error = null;
    },
  },
});

export const {
  clearAuthError,
  loginFailure,
  loginRequest,
  loginSuccess,
  logout,
  restoreDone,
  restoreStart,
} = authSlice.actions;

export const loginThunk = createAsyncThunk<
  AuthResponse,
  LoginRequest,
  { rejectValue: string }
>('auth/loginThunk', async (credentials, { dispatch, rejectWithValue }) => {
  dispatch(loginRequest());
  try {
    const response = await dispatch(
      authApi.endpoints.login.initiate(credentials),
    ).unwrap();

    await saveTokens({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
    });
    saveUser(response.user);

    dispatch(
      loginSuccess({
        token: response.accessToken,
        user: response.user,
      }),
    );
    return response;
  } catch (err) {
    const message = getErrorMessage(err);
    dispatch(loginFailure(message));
    return rejectWithValue(message);
  }
});

export const registerThunk = createAsyncThunk<
  AuthResponse,
  RegisterRequest,
  { rejectValue: string }
>('auth/registerThunk', async (payload, { dispatch, rejectWithValue }) => {
  try {
    const response = await dispatch(
      authApi.endpoints.register.initiate(payload),
    ).unwrap();
    return response;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const restoreSessionThunk = createAsyncThunk<void, void>(
  'auth/restoreSessionThunk',
  async (_arg, { dispatch }) => {
    dispatch(restoreStart());
    try {
      const [tokens, user] = await Promise.all([
        loadTokens(),
        Promise.resolve(loadUser()),
      ]);

      if (tokens?.accessToken && user) {
        dispatch(restoreDone({ token: tokens.accessToken, user }));
        return;
      }
    } catch {
      // Fall through to unauthenticated state if secure storage read fails.
    }

    dispatch(restoreDone(null));
  },
);

export const logoutThunk = createAsyncThunk<void, void>(
  'auth/logoutThunk',
  async (_arg, { dispatch }) => {
    try {
      await clearTokens();
    } finally {
      clearUser();
      dispatch(baseApi.util.resetApiState());
      dispatch(logout());
    }
  },
);

export const authReducer = authSlice.reducer;
