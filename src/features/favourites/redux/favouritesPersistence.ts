import {
  createAsyncThunk,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit';
import type { FavouriteItem } from '@/features/favourites/types';
import { deleteStoredPhoto } from '@/features/favourites/utils';
import { STORAGE_KEYS, getJSON, setJSON } from '@/services';
import {
  clearNote,
  removePhoto,
  setFavourites,
  setNote,
  setPhoto,
  toggleFavourite,
  type FavouritesState,
} from './favouritesSlice';

interface StateWithFavourites {
  favourites: FavouritesState;
}

export const restoreFavouritesThunk = createAsyncThunk<void, void>(
  'favourites/restoreFavouritesThunk',
  (_arg, { dispatch }) => {
    const saved = getJSON<FavouriteItem[]>(STORAGE_KEYS.FAVOURITES);
    if (Array.isArray(saved)) {
      dispatch(setFavourites(saved));
    }
  },
);

export const favouritesListenerMiddleware = createListenerMiddleware();

favouritesListenerMiddleware.startListening({
  matcher: isAnyOf(toggleFavourite, setNote, clearNote, setPhoto, removePhoto),
  effect: (action, listenerApi) => {
    const state = listenerApi.getState() as StateWithFavourites;
    const prevState = listenerApi.getOriginalState() as StateWithFavourites;

    setJSON<FavouriteItem[]>(STORAGE_KEYS.FAVOURITES, state.favourites.items);

    if (toggleFavourite.match(action)) {
      const removed = prevState.favourites.items.find(
        item => item.id === action.payload.id,
      );
      const stillPresent = state.favourites.items.some(
        item => item.id === action.payload.id,
      );
      if (removed?.photoUri && !stillPresent) {
        deleteStoredPhoto(removed.photoUri).catch(() => undefined);
      }
      return;
    }

    if (setPhoto.match(action)) {
      const previous = prevState.favourites.items.find(
        item => item.id === action.payload.id,
      );
      if (previous?.photoUri && previous.photoUri !== action.payload.uri) {
        deleteStoredPhoto(previous.photoUri).catch(() => undefined);
      }
      return;
    }

    if (removePhoto.match(action)) {
      const previous = prevState.favourites.items.find(
        item => item.id === action.payload,
      );
      if (previous?.photoUri) {
        deleteStoredPhoto(previous.photoUri).catch(() => undefined);
      }
    }
  },
});
