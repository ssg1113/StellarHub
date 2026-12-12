import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { ArticleCard } from '@/features/articles/components';
import type { Article } from '@/features/articles/types';
import { store } from '@/redux';
import { ThemeProvider } from '@/theme';

const mockArticle: Article = {
  id: 101,
  title: 'Artemis Mission Completes Lunar Flyby',
  url: 'https://example.com/artemis',
  image_url: 'https://example.com/artemis.jpg',
  news_site: 'SpaceNews',
  summary: 'Orion capsule successfully completed its close lunar pass.',
  published_at: '2026-12-05T08:00:00Z',
  updated_at: '2026-12-05T09:00:00Z',
  featured: true,
  launches: [],
  events: [],
};

describe('ArticleCard', () => {
  it('renders article title and calls onPress with article id', async () => {
    // Arrange
    const onPress = jest.fn();
    const { getByText, getByTestId } = await render(
      <Provider store={store}>
        <ThemeProvider>
          <ArticleCard
            article={mockArticle}
            onPress={onPress}
            hasNote
            hasPhoto
          />
        </ThemeProvider>
      </Provider>,
    );

    // Assert initial render
    expect(getByText('Artemis Mission Completes Lunar Flyby')).toBeTruthy();
    expect(getByText('SpaceNews')).toBeTruthy();
    expect(getByTestId('card-note-indicator')).toBeTruthy();
    expect(getByTestId('card-photo-indicator')).toBeTruthy();

    // Act
    await fireEvent.press(getByTestId(`article-card-${mockArticle.id}`));

    // Assert callback received ID only
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledWith(101);
  });
});
