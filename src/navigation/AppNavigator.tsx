import React, { useEffect, useMemo } from 'react';
import { StatusBar } from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { LoadingScreen } from '@/components';
import { useAuth } from '@/features/auth/redux';
import { restoreFavouritesThunk } from '@/features/favourites/redux';
import { useAppDispatch } from '@/redux';
import { useTheme } from '@/theme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

export function AppNavigator(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const { isAuthenticated, restoring, restoreSession } = useAuth();
  const { theme, isDark } = useTheme();

  useEffect(() => {
    restoreSession().catch(() => undefined);
    dispatch(restoreFavouritesThunk());
  }, [dispatch, restoreSession]);

  const navigationTheme = useMemo(() => {
    const baseTheme = isDark ? DarkTheme : DefaultTheme;
    return {
      ...baseTheme,
      colors: {
        ...baseTheme.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
        border: theme.colors.borderLight,
        notification: theme.colors.favorite,
      },
    };
  }, [isDark, theme]);

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {restoring ? (
        <LoadingScreen message="Restoring your StellarHub session..." />
      ) : (
        <NavigationContainer theme={navigationTheme}>
          {isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />}
        </NavigationContainer>
      )}
    </>
  );
}
