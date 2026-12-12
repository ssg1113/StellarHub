import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Alert, Image, Linking, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  EmptyState,
  ErrorState,
  Icon,
  LoadingScreen,
  Screen,
} from '@/components';
import { useGetArticleByIdQuery } from '@/features/articles/api';
import { formatPublishedDate } from '@/features/articles/utils';
import { getErrorMessage } from '@/features/auth/utils';
import {
  FavouriteToggle,
  NotesAndPhotoSection,
} from '@/features/favourites/components';
import {
  clearNote,
  removePhoto,
  selectFavouriteById,
  setNote,
  setPhoto,
} from '@/features/favourites/redux';
import { usePhotoPicker } from '@/features/favourites/utils';
import type { HomeStackScreenProps } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/redux';
import { useTheme, type Theme } from '@/theme';

function isNotFoundError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    (err as { status: unknown }).status === 404
  );
}

export function ArticleDetailScreen({
  navigation,
  route,
}: HomeStackScreenProps<'ArticleDetail'>): React.JSX.Element {
  const { articleId } = route.params;
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const dispatch = useAppDispatch();

  const favouriteItem = useAppSelector(state =>
    selectFavouriteById(state, articleId),
  );

  const { data, isLoading, isError, error, refetch } =
    useGetArticleByIdQuery(articleId);

  const article = data ?? favouriteItem?.article;
  const [imageFailed, setImageFailed] = useState(false);

  const { pickFromCamera, pickFromGallery, isPicking } = usePhotoPicker();

  useEffect(() => {
    setImageFailed(false);
  }, [article?.image_url]);

  const renderHeaderRight = useMemo(() => {
    if (!article) {
      return undefined;
    }
    return () => <FavouriteToggle article={article} />;
  }, [article]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: renderHeaderRight,
    });
  }, [navigation, renderHeaderRight]);

  if (isLoading && !article) {
    return (
      <Screen padded={false}>
        <LoadingScreen message="Loading article..." />
      </Screen>
    );
  }

  if (isError && !article) {
    if (isNotFoundError(error)) {
      return (
        <Screen padded={false}>
          <EmptyState
            icon="alert-triangle"
            title="Article not found"
            description="This article may have been removed or is unavailable."
            actionLabel="Go Back"
            onAction={() => navigation.goBack()}
          />
        </Screen>
      );
    }

    return (
      <Screen padded={false}>
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => {
            refetch();
          }}
        />
      </Screen>
    );
  }

  if (!article) {
    return (
      <Screen padded={false}>
        <EmptyState
          icon="file-text"
          title="Article not found"
          actionLabel="Go Back"
          onAction={() => navigation.goBack()}
        />
      </Screen>
    );
  }

  const showImage = Boolean(article.image_url) && !imageFailed;

  const handleOpenOriginal = async () => {
    try {
      const supported = await Linking.canOpenURL(article.url);
      if (!supported) {
        Alert.alert('Cannot open link', 'The article URL could not be opened.');
        return;
      }
      await Linking.openURL(article.url);
    } catch {
      Alert.alert('Cannot open link', 'The article URL could not be opened.');
    }
  };

  const handlePickFromCamera = async () => {
    const uri = await pickFromCamera();
    if (uri) {
      dispatch(setPhoto({ id: article.id, uri }));
    }
  };

  const handlePickFromGallery = async () => {
    const uri = await pickFromGallery();
    if (uri) {
      dispatch(setPhoto({ id: article.id, uri }));
    }
  };

  return (
    <Screen scrollable edges={['left', 'right', 'bottom']}>
      {showImage ? (
        <Image
          source={{ uri: article.image_url }}
          style={styles.heroImage}
          resizeMode="cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={styles.heroPlaceholder}>
          <Icon
            name="image"
            size={theme.iconSizes.xl}
            color={theme.colors.textMuted}
          />
        </View>
      )}

      <View style={styles.metaRow}>
        <Text style={styles.newsSite}>{article.news_site}</Text>
        <Text style={styles.date}>
          {formatPublishedDate(article.published_at)}
        </Text>
      </View>

      <Text style={styles.title}>{article.title}</Text>

      <Text style={styles.summary}>
        {article.summary || 'No summary available for this article.'}
      </Text>

      <Button
        title="Read Original Article"
        onPress={handleOpenOriginal}
        testID="open-original-article-button"
        style={styles.openUrlButton}
      />

      {favouriteItem ? (
        <NotesAndPhotoSection
          note={favouriteItem.note}
          photoUri={favouriteItem.photoUri}
          isPickingPhoto={isPicking}
          onSaveNote={note => dispatch(setNote({ id: article.id, note }))}
          onClearNote={() => dispatch(clearNote(article.id))}
          onPickFromCamera={handlePickFromCamera}
          onPickFromGallery={handlePickFromGallery}
          onRemovePhoto={() => dispatch(removePhoto(article.id))}
        />
      ) : null}
    </Screen>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    heroImage: {
      width: '100%',
      height: theme.spacing.xxl * 7,
      borderRadius: theme.radii.lg,
      backgroundColor: theme.colors.surfaceElevated,
      marginBottom: theme.spacing.lg,
    },
    heroPlaceholder: {
      width: '100%',
      height: theme.spacing.xxl * 7,
      borderRadius: theme.radii.lg,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.lg,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.sm,
      gap: theme.spacing.sm,
    },
    newsSite: {
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.primary,
    },
    date: {
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      color: theme.colors.textMuted,
    },
    title: {
      fontSize: theme.typography.sizes.xxl,
      lineHeight: theme.typography.lineHeights.xxl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    summary: {
      fontSize: theme.typography.sizes.md,
      lineHeight: theme.typography.lineHeights.md,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xl,
    },
    openUrlButton: {
      width: '100%',
    },
  });
}
