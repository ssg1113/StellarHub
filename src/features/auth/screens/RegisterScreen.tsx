import React, { useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Icon, Screen, TextField } from '@/components';
import { useAuth } from '@/features/auth/redux';
import {
  getErrorMessage,
  registerSchema,
  type RegisterFormValues,
} from '@/features/auth/utils';
import type { AuthStackScreenProps } from '@/navigation/types';
import { useTheme, type Theme } from '@/theme';

export function RegisterScreen({
  navigation,
}: AuthStackScreenProps<'Register'>): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { register } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setSubmitting(true);
    setServerError(null);
    try {
      await register({
        firstName: values.firstName,
        lastName: values.lastName,
        username: values.username,
        email: values.email,
        password: values.password,
      });
      navigation.navigate('SignIn', {
        successMessage:
          'Account created! DummyJSON registration is simulated, so sign in with emilys / emilyspass.',
      });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Register a StellarHub profile to start saving articles.
        </Text>
      </View>

      {serverError ? (
        <View style={styles.errorBanner} accessibilityRole="alert">
          <Icon
            name="alert-circle"
            size={theme.iconSizes.md}
            color={theme.colors.error}
          />
          <Text style={styles.errorText}>{serverError}</Text>
        </View>
      ) : null}

      <View style={styles.form}>
        <Controller
          control={control}
          name="firstName"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="First name"
              placeholder="Emily"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.firstName?.message}
              testID="register-first-name"
              containerStyle={styles.fieldSpacing}
            />
          )}
        />

        <Controller
          control={control}
          name="lastName"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Last name"
              placeholder="Johnson"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.lastName?.message}
              testID="register-last-name"
              containerStyle={styles.fieldSpacing}
            />
          )}
        />

        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Username"
              placeholder="At least 3 characters"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.username?.message}
              testID="register-username"
              containerStyle={styles.fieldSpacing}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Email"
              placeholder="explorer@stellarhub.space"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="none"
              keyboardType="email-address"
              error={errors.email?.message}
              testID="register-email"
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
              placeholder="Min 8 chars, letter & number"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry
              autoCapitalize="none"
              error={errors.password?.message}
              testID="register-password"
              containerStyle={styles.fieldSpacing}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              label="Confirm password"
              placeholder="Re-enter your password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry
              autoCapitalize="none"
              error={errors.confirmPassword?.message}
              testID="register-confirm-password"
              containerStyle={styles.lastFieldSpacing}
            />
          )}
        />

        <Button
          title="Register"
          onPress={handleSubmit(onSubmit)}
          loading={submitting}
          disabled={submitting}
          testID="register-submit"
          style={styles.submitButton}
        />

        <Button
          title="Back to Sign In"
          variant="secondary"
          disabled={submitting}
          onPress={() => navigation.goBack()}
        />
      </View>
    </Screen>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    header: {
      marginBottom: theme.spacing.lg,
    },
    title: {
      fontSize: theme.typography.sizes.xxl,
      lineHeight: theme.typography.lineHeights.xxl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    subtitle: {
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      color: theme.colors.textSecondary,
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
    lastFieldSpacing: {
      marginBottom: theme.spacing.lg,
    },
    submitButton: {
      marginBottom: theme.spacing.md,
    },
  });
}
