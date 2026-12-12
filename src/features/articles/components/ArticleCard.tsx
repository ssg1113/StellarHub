import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components';
import type { Article } from '@/features/articles/types';
import { formatPublishedDate } from '@/features/articles/utils';
import { FavouriteToggle } from '@/features/favourites/components';
import { useTheme, type Theme } from '@/theme';

export interface ArticleCardProps {
  article: Article;
  onPress: (articleId: number) => void;
  hasNote?: boolean;
  hasPhoto?: boolean;
  testID?: string;
}

export const ArticleCard = React.memo(function ArticleCardComponent({
  article,
  onPress,
  hasNote = false,
  hasPhoto = false,
  testID,
}: ArticleCardProps): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [article.image_url]);

  const showImage = Boolean(article.image_url) && !imageFailed;

  return (
    <Pressable
      onPress={() => onPress(article.id)}
      accessibilityRole="button"
      accessibilityLabel={`Open article ${article.title}`}
      testID={testID ?? `article-card-${article.id}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {showImage ? (
        <Image
          source={{ uri: article.image_url }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Icon
            name="image"
            size={theme.iconSizes.xl}
            color={theme.colors.textMuted}
          />
        </View>
      )}

      <View style={styles.body}>
        <View style={styles.metaRow}>
          <View style={styles.metaTextGroup}>
            <Text style={styles.newsSite} numberOfLines={1}>
              {article.news_site}
            </Text>
            <Text style={styles.date}>
              {formatPublishedDate(article.published_at)}
            </Text>
          </View>
          <View style={styles.actionsRow}>
            {hasNote ? (
              <View style={styles.indicatorBadge} testID="card-note-indicator">
                <Icon
                  name="file-text"
                  size={theme.iconSizes.sm}
                  color={theme.colors.primary}
                />
              </View>
            ) : null}
            {hasPhoto ? (
              <View style={styles.indicatorBadge} testID="card-photo-indicator">
                <Icon
                  name="camera"
                  size={theme.iconSizes.sm}
                  color={theme.colors.secondary}
                />
              </View>
            ) : null}
            <FavouriteToggle article={article} />
          </View>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>

        {article.summary ? (
          <Text style={styles.summary} numberOfLines={3}>
            {article.summary}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
});

function createStyles(theme: Theme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.borderLight,
      overflow: 'hidden',
      marginBottom: theme.spacing.md,
    },
    pressed: {
      opacity: 0.9,
    },
    image: {
      width: '100%',
      height: theme.spacing.xxl * 5,
      backgroundColor: theme.colors.surfaceElevated,
    },
    imagePlaceholder: {
      width: '100%',
      height: theme.spacing.xxl * 5,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: {
      padding: theme.spacing.md,
      gap: theme.spacing.xs,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.sm,
    },
    metaTextGroup: {
      flex: 1,
    },
    newsSite: {
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.primary,
    },
    date: {
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      color: theme.colors.textMuted,
    },
    actionsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    indicatorBadge: {
      padding: theme.spacing.xs,
      borderRadius: theme.radii.sm,
      backgroundColor: theme.colors.surfaceElevated,
    },
    title: {
      fontSize: theme.typography.sizes.lg,
      lineHeight: theme.typography.lineHeights.lg,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text,
    },
    summary: {
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      color: theme.colors.textSecondary,
    },
  });
}
