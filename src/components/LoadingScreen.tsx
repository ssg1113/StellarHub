import React, { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme, type Theme } from '@/theme';

export interface LoadingScreenProps {
  message?: string;
  testID?: string;
}

export function LoadingScreen({
  message,
  testID,
}: LoadingScreenProps): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container} testID={testID}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.xl,
      backgroundColor: theme.colors.background,
    },
    message: {
      marginTop: theme.spacing.md,
      fontSize: theme.typography.sizes.md,
      lineHeight: theme.typography.lineHeights.md,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });
}
