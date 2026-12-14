import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '@/api';
import { authReducer } from '@/features/auth/redux/authSlice';
import { favouritesReducer } from '@/features/favourites/redux/favouritesSlice';

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  favourites: favouritesReducer,
});
