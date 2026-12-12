import type { Article } from '@/features/articles/types';

export interface FavouriteItem {
  id: number;
  article: Article;
  note?: string;
  photoUri?: string;
  addedAt: number;
}
