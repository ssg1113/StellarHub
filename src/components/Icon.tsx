import React from 'react';
import { type StyleProp, type TextStyle } from 'react-native';
import {
  Feather,
  type FeatherIconName,
} from '@react-native-vector-icons/feather/static';
import { useTheme } from '@/theme';

export type IconName = FeatherIconName;

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  testID?: string;
}

export function Icon({
  name,
  size,
  color,
  style,
  accessibilityLabel,
  testID,
}: IconProps): React.JSX.Element {
  const { theme } = useTheme();

  return (
    <Feather
      name={name}
      size={size ?? theme.iconSizes.md}
      color={color ?? theme.colors.text}
      style={style}
      accessibilityLabel={accessibilityLabel}
      accessible={Boolean(accessibilityLabel)}
      testID={testID}
    />
  );
}
