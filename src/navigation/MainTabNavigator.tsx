import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon } from '@/components';
import { selectFavouriteCount } from '@/features/favourites/redux';
import { FavouritesScreen } from '@/features/favourites/screens';
import type { RootTabParamList } from '@/navigation/types';
import { useAppSelector } from '@/redux';
import { useTheme } from '@/theme';
import { HomeNavigator } from './HomeNavigator';

const Tab = createBottomTabNavigator<RootTabParamList>();

interface TabIconProps {
  color: string;
  size: number;
}

function renderHomeTabIcon({ color, size }: TabIconProps): React.JSX.Element {
  return <Icon name="compass" size={size} color={color} />;
}

function renderFavouritesTabIcon({
  color,
  size,
}: TabIconProps): React.JSX.Element {
  return <Icon name="heart" size={size} color={color} />;
}

function formatBadge(count: number): string | undefined {
  if (count <= 0) {
    return undefined;
  }
  return count > 99 ? '99+' : String(count);
}

export function MainTabNavigator(): React.JSX.Element {
  const { theme } = useTheme();
  const favouriteCount = useAppSelector(selectFavouriteCount);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.borderLight,
        },
        tabBarBadgeStyle: {
          backgroundColor: theme.colors.favorite,
          color: theme.colors.onPrimary,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          title: 'Discover',
          tabBarIcon: renderHomeTabIcon,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesScreen}
        options={{
          title: 'Favourites',
          tabBarIcon: renderFavouritesTabIcon,
          tabBarBadge: formatBadge(favouriteCount),
        }}
      />
    </Tab.Navigator>
  );
}
