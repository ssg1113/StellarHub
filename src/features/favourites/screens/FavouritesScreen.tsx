import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { EmptyState, Screen } from '@/components';
import { ArticleCard } from '@/features/articles/components';
import { selectFavourites } from '@/features/favourites/redux';
import type { FavouriteItem } from '@/features/favourites/types';
import type { RootTabScreenProps } from '@/navigation/types';
import { useAppSelector } from '@/redux';
import { useTheme, type Theme } from '@/theme';

export function FavouritesScreen({
  navigation,
}: RootTabScreenProps<'FavouritesTab'>): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const favourites = useAppSelector(selectFavourites);

  const handleOpenArticle = useCallback(
    (articleId: number) => {
      navigation.navigate('HomeTab', {
        screen: 'ArticleDetail',
        params: { articleId },
      });
    },
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<FavouriteItem>>(
    ({ item }) => (
      <ArticleCard
        article={item.article}
        onPress={handleOpenArticle}
        hasNote={Boolean(item.note)}
        hasPhoto={Boolean(item.photoUri)}
      />
    ),
    [handleOpenArticle],
  );

  const keyExtractor = useCallback(
    (item: FavouriteItem) => String(item.id),
    [],
  );

  return (
    <Screen
      padded={false}
      edges={['top', 'left', 'right']}
      testID="favourites-screen"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Favourites</Text>
        <Text style={styles.subtitle}>
          {favourites.length === 1
            ? '1 saved article'
            : `${favourites.length} saved articles`}
        </Text>
      </View>

      {favourites.length === 0 ? (
        <EmptyState
          icon="heart"
          title="No favourites yet"
          description="Tap the heart icon on any space article to save it here for offline reading."
        />
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </Screen>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    header: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      borderBottomWidth: theme.borderWidth.thin,
      borderBottomColor: theme.colors.borderLight,
      backgroundColor: theme.colors.surface,
    },
    title: {
      fontSize: theme.typography.sizes.xl,
      lineHeight: theme.typography.lineHeights.xl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text,
    },
    subtitle: {
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      color: theme.colors.textSecondary,
    },
    listContent: {
      padding: theme.spacing.lg,
    },
  });
}
