import React, { useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Icon, Screen, TextField } from '@/components';
import { useAuth } from '@/features/auth/redux';
import { loginSchema, type LoginFormValues } from '@/features/auth/utils';
import type { AuthStackScreenProps } from '@/navigation/types';
import { useTheme, type Theme } from '@/theme';

export function SignInScreen({
  navigation,
  route,
}: AuthStackScreenProps<'SignIn'>): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { login, loading, error, clearError } = useAuth();
  const successMessage = route.params?.successMessage;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values);
    } catch {
      // Error state is handled in authSlice and displayed below.
    }
  };

  return (
    <Screen scrollable>
      <View style={styles.header}>
        <View style={styles.logoBadge}>
          <Icon
            name="compass"
            size={theme.iconSizes.xl}
            color={theme.colors.primary}
          />
        </View>
        <Text style={styles.title}>Welcome to StellarHub</Text>
        <Text style={styles.subtitle}>
          Sign in to explore spaceflight news and save discoveries.
        </Text>
      </View>

      {successMessage ? (
        <View style={styles.successBanner}>
          <Icon
            name="check-circle"
            size={theme.iconSizes.md}
            color={theme.colors.success}
          />
          <Text style={styles.successText}>{successMessage}</Text>
        </View>
      ) : null}

      {error ? (
        <View style={styles.errorBanner} accessibilityRole="alert">
          <Icon
            name="alert-circle"
            size={theme.iconSizes.md}
            color={theme.colors.error}
          />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.form}>
        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Username"
              placeholder="e.g. emilys"
              value={value}
              onChangeText={text => {
                if (error) {
                  clearError();
                }
                onChange(text);
              }}
              onBlur={onBlur}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              error={errors.username?.message}
              testID="sign-in-username"
              containerStyle={styles.fieldSpacing}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Password"
              placeholder="Enter your password"
              value={value}
              onChangeText={text => {
                if (error) {
                  clearError();
                }
                onChange(text);
              }}
              onBlur={onBlur}
              secureTextEntry
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={() => {
                handleSubmit(onSubmit)();
              }}
              error={errors.password?.message}
              testID="sign-in-password"
              containerStyle={styles.fieldSpacing}
            />
          )}
        />

        <Text style={styles.demoHint}>Demo account: emilys / emilyspass</Text>

        <Button
          title="Sign In"
          onPress={handleSubmit(onSubmit)}
          loading={loading}
          disabled={loading}
          testID="sign-in-submit"
          style={styles.submitButton}
        />

        <Button
          title="Create an account"
          variant="secondary"
          disabled={loading}
          onPress={() => {
            clearError();
            navigation.navigate('Register');
          }}
        />
      </View>
    </Screen>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    header: {
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
      alignItems: 'center',
    },
    logoBadge: {
      width: theme.spacing.xxl * 2,
      height: theme.spacing.xxl * 2,
      borderRadius: theme.radii.full,
      backgroundColor: theme.colors.surfaceElevated,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.md,
    },
    title: {
      fontSize: theme.typography.sizes.xxl,
      lineHeight: theme.typography.lineHeights.xxl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.xs,
    },
    subtitle: {
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
    successBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      backgroundColor: theme.colors.successBackground,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.success,
      borderRadius: theme.radii.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    successText: {
      flex: 1,
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      color: theme.colors.success,
    },
    errorBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      backgroundColor: theme.colors.errorBackground,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.error,
      borderRadius: theme.radii.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    errorText: {
      flex: 1,
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      color: theme.colors.error,
    },
    form: {
      width: '100%',
    },
    fieldSpacing: {
      marginBottom: theme.spacing.md,
    },
    demoHint: {
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      color: theme.colors.textMuted,
      marginBottom: theme.spacing.lg,
    },
    submitButton: {
      marginBottom: theme.spacing.md,
    },
  });
}
