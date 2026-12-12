import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useTheme, type Theme } from '@/theme';
import { Icon } from './Icon';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string;
  accessibilityLabel?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export function TextField({
  label,
  error,
  accessibilityLabel,
  secureTextEntry,
  containerStyle,
  editable = true,
  ...rest
}: TextFieldProps): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const showPasswordToggle = Boolean(secureTextEntry);
  const effectiveSecureTextEntry = showPasswordToggle
    ? !isPasswordVisible
    : false;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrapper,
          Boolean(error) && styles.inputWrapperError,
          !editable && styles.inputWrapperDisabled,
        ]}
      >
        <TextInput
          {...rest}
          editable={editable}
          secureTextEntry={effectiveSecureTextEntry}
          placeholderTextColor={theme.colors.textMuted}
          accessibilityLabel={accessibilityLabel ?? label}
          style={styles.input}
        />
        {showPasswordToggle ? (
          <Pressable
            onPress={() => setIsPasswordVisible(prev => !prev)}
            hitSlop={theme.hitSlop.sm}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
            style={styles.toggleButton}
          >
            <Icon
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={theme.iconSizes.md}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      width: '100%',
    },
    label: {
      fontSize: theme.typography.sizes.sm,
      lineHeight: theme.typography.lineHeights.sm,
      fontWeight: theme.typography.weights.medium,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: theme.touchTarget.minHeight,
      backgroundColor: theme.colors.surface,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      paddingLeft: theme.spacing.md,
    },
    inputWrapperError: {
      borderColor: theme.colors.error,
    },
    inputWrapperDisabled: {
      backgroundColor: theme.colors.surfaceElevated,
    },
    input: {
      flex: 1,
      minHeight: theme.touchTarget.minHeight,
      fontSize: theme.typography.sizes.md,
      color: theme.colors.text,
      paddingVertical: theme.spacing.sm,
      paddingRight: theme.spacing.md,
    },
    toggleButton: {
      minWidth: theme.touchTarget.minWidth,
      minHeight: theme.touchTarget.minHeight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    errorText: {
      marginTop: theme.spacing.xs,
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      color: theme.colors.error,
    },
  });
}
