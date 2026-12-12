import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ArticleDetailScreen, HomeScreen } from '@/features/articles/screens';
import type { HomeStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator(): React.JSX.Element {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ArticleDetail"
        component={ArticleDetailScreen}
        options={{ title: 'Article Details' }}
      />
    </Stack.Navigator>
  );
}
