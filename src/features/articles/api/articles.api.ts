import { baseApi } from '@/api';
import type {
  Article,
  GetArticlesParams,
  PaginatedArticlesResponse,
} from '@/features/articles/types';

export const articlesApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getArticles: builder.query<
      PaginatedArticlesResponse,
      GetArticlesParams | void
    >({
      query: params => ({
        url: '/articles/',
        params: {
          limit: params?.limit ?? 20,
          offset: params?.offset ?? 0,
        },
      }),
      providesTags: result =>
        result
          ? [
              ...result.results.map(({ id }) => ({
                type: 'Articles' as const,
                id,
              })),
              { type: 'Articles', id: 'LIST' },
            ]
          : [{ type: 'Articles', id: 'LIST' }],
    }),
    getArticleById: builder.query<Article, number>({
      query: id => `/articles/${id}/`,
      providesTags: (_result, _error, id) => [{ type: 'Article', id }],
    }),
  }),
});

export const { useGetArticlesQuery, useGetArticleByIdQuery } = articlesApi;
