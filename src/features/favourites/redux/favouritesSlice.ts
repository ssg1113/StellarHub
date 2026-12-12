import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Article } from '@/features/articles/types';
import type { FavouriteItem } from '@/features/favourites/types';

export interface FavouritesState {
  items: FavouriteItem[];
}

interface StateWithFavourites {
  favourites: FavouritesState;
}

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    setFavourites: (state, action: PayloadAction<FavouriteItem[]>) => {
      state.items = action.payload;
    },
    toggleFavourite: (state, action: PayloadAction<Article>) => {
      const existingIndex = state.items.findIndex(
        item => item.id === action.payload.id,
      );

      if (existingIndex >= 0) {
        // Removing the favourite automatically discards its attached note and photoUri.
        state.items.splice(existingIndex, 1);
      } else {
        state.items.unshift({
          id: action.payload.id,
          article: action.payload,
          addedAt: Date.now(),
        });
      }
    },
    setNote: (state, action: PayloadAction<{ id: number; note: string }>) => {
      const item = state.items.find(entry => entry.id === action.payload.id);
      if (!item) {
        return;
      }
      item.note = action.payload.note;
    },
    clearNote: (state, action: PayloadAction<number>) => {
      const item = state.items.find(entry => entry.id === action.payload);
      if (!item) {
        return;
      }
      delete item.note;
    },
    setPhoto: (state, action: PayloadAction<{ id: number; uri: string }>) => {
      const item = state.items.find(entry => entry.id === action.payload.id);
      if (!item) {
        return;
      }
      item.photoUri = action.payload.uri;
    },
    removePhoto: (state, action: PayloadAction<number>) => {
      const item = state.items.find(entry => entry.id === action.payload);
      if (!item) {
        return;
      }
      delete item.photoUri;
    },
  },
});

export const {
  clearNote,
  removePhoto,
  setFavourites,
  setNote,
  setPhoto,
  toggleFavourite,
} = favouritesSlice.actions;

export const selectFavourites = (state: StateWithFavourites): FavouriteItem[] =>
  state.favourites.items;

export const selectFavouriteCount = (state: StateWithFavourites): number =>
  state.favourites.items.length;

export const selectIsFavourite = (
  state: StateWithFavourites,
  id: number,
): boolean => state.favourites.items.some(item => item.id === id);

export const selectFavouriteById = (
  state: StateWithFavourites,
  id: number,
): FavouriteItem | undefined =>
  state.favourites.items.find(item => item.id === id);

export const favouritesReducer = favouritesSlice.reducer;
