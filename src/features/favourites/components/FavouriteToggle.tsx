import React, { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Icon } from '@/components';
import type { Article } from '@/features/articles/types';
import {
  selectIsFavourite,
  toggleFavourite,
} from '@/features/favourites/redux';
import { useAppDispatch, useAppSelector } from '@/redux';
import { useTheme, type Theme } from '@/theme';

export interface FavouriteToggleProps {
  article: Article;
  testID?: string;
}

export function FavouriteToggle({
  article,
  testID,
}: FavouriteToggleProps): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(state =>
    selectIsFavourite(state, article.id),
  );

  return (
    <Pressable
      onPress={() => dispatch(toggleFavourite(article))}
      hitSlop={theme.hitSlop.sm}
      accessibilityRole="button"
      accessibilityLabel={
        isFavourite
          ? `Remove ${article.title} from favourites`
          : `Add ${article.title} to favourites`
      }
      accessibilityState={{ selected: isFavourite }}
      testID={testID ?? `favourite-toggle-${article.id}`}
      style={({ pressed }) => [
        styles.button,
        isFavourite && styles.buttonActive,
        pressed && styles.pressed,
      ]}
    >
      <Icon
        name="heart"
        size={theme.iconSizes.md}
        color={isFavourite ? theme.colors.favorite : theme.colors.textSecondary}
      />
    </Pressable>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    button: {
      minWidth: theme.touchTarget.minWidth,
      minHeight: theme.touchTarget.minHeight,
      borderRadius: theme.radii.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonActive: {
      backgroundColor: theme.colors.errorBackground,
    },
    pressed: {
      opacity: 0.75,
    },
  });
}
