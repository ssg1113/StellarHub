import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  EmptyState,
  ErrorState,
  Icon,
  LoadingScreen,
  Screen,
} from '@/components';
import { useGetArticlesQuery } from '@/features/articles/api';
import { ArticleCard } from '@/features/articles/components';
import type { Article } from '@/features/articles/types';
import { useAuth } from '@/features/auth/redux';
import { getErrorMessage } from '@/features/auth/utils';
import type { HomeStackScreenProps } from '@/navigation/types';
import { useTheme, type Theme } from '@/theme';

export function HomeScreen({
  navigation,
}: HomeStackScreenProps<'Home'>): React.JSX.Element {
  const { theme, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { user, logout } = useAuth();
  const { data, isLoading, isError, error, isFetching, refetch } =
    useGetArticlesQuery({ limit: 20, offset: 0 });

  const articles = data?.results ?? [];

  const handleOpenArticle = useCallback(
    (articleId: number) => {
      navigation.navigate('ArticleDetail', { articleId });
    },
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<Article>>(
    ({ item }) => <ArticleCard article={item} onPress={handleOpenArticle} />,
    [handleOpenArticle],
  );

  const keyExtractor = useCallback((item: Article) => String(item.id), []);

  const displayName = user?.firstName || user?.username || 'Space Explorer';

  return (
    <Screen
      padded={false}
      edges={['top', 'left', 'right']}
      testID="home-screen"
    >
      <View style={styles.header}>
        <View style={styles.headerTextGroup}>
          <Text style={styles.greeting}>Hello, {displayName}</Text>
          <Text style={styles.subtitle}>Latest Space &amp; Science News</Text>
        </View>

        <View style={styles.headerActions}>
          <View style={styles.themeToggle}>
            <Icon
              name={isDark ? 'moon' : 'sun'}
              size={theme.iconSizes.sm}
              color={theme.colors.textSecondary}
            />
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              accessibilityLabel="Toggle dark mode"
              testID="dark-mode-switch"
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor={theme.colors.surface}
            />
          </View>

          <Pressable
            onPress={() => {
              logout().catch(() => undefined);
            }}
            hitSlop={theme.hitSlop.sm}
            accessibilityRole="button"
            accessibilityLabel="Sign out"
            testID="logout-button"
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && styles.pressed,
            ]}
          >
            <Icon
              name="log-out"
              size={theme.iconSizes.md}
              color={theme.colors.text}
            />
          </Pressable>
        </View>
      </View>

      {isLoading ? (
        <LoadingScreen message="Loading spaceflight discoveries..." />
      ) : isError ? (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => {
            refetch();
          }}
        />
      ) : articles.length === 0 ? (
        <EmptyState
          icon="compass"
          title="No articles found"
          description="Pull to refresh or try again in a moment."
          actionLabel="Refresh"
          onAction={() => {
            refetch();
          }}
        />
      ) : (
        <FlatList
          data={articles}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          refreshing={isFetching && !isLoading}
          onRefresh={() => {
            refetch();
          }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </Screen>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      borderBottomWidth: theme.borderWidth.thin,
      borderBottomColor: theme.colors.borderLight,
      backgroundColor: theme.colors.surface,
      gap: theme.spacing.sm,
    },
    headerTextGroup: {
      flex: 1,
    },
    greeting: {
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
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    themeToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
      minHeight: theme.touchTarget.minHeight,
    },
    logoutButton: {
      minWidth: theme.touchTarget.minWidth,
      minHeight: theme.touchTarget.minHeight,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radii.full,
    },
    pressed: {
      opacity: 0.7,
    },
    listContent: {
      padding: theme.spacing.lg,
    },
  });
}
