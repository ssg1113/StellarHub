import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/api';
import { favouritesListenerMiddleware } from '@/features/favourites/redux/favouritesPersistence';
import { rootReducer } from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .prepend(favouritesListenerMiddleware.middleware)
      .concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
