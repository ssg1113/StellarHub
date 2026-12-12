import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '@/api';
import { authReducer } from '@/features/auth/redux';
import { favouritesReducer } from '@/features/favourites/redux';

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  favourites: favouritesReducer,
});
