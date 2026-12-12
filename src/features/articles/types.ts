export interface ArticleAuthor {
  name: string;
  socials: Record<string, string | null> | null;
}

export interface ArticleLaunch {
  launch_id: string;
  provider: string;
}

export interface ArticleEvent {
  event_id: number;
  provider: string;
}

export interface Article {
  id: number;
  title: string;
  authors?: ArticleAuthor[];
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  launches: ArticleLaunch[];
  events: ArticleEvent[];
}

export interface PaginatedArticlesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}

export interface GetArticlesParams {
  limit?: number;
  offset?: number;
}
