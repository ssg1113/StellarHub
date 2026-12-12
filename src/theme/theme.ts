import { darkColors, lightColors, type ThemeColors } from './colors';
import {
  borderWidth,
  hitSlop,
  iconSizes,
  radii,
  spacing,
  touchTarget,
} from './spacing';
import { typography } from './typography';

export interface Theme {
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  touchTarget: typeof touchTarget;
  iconSizes: typeof iconSizes;
  borderWidth: typeof borderWidth;
  hitSlop: typeof hitSlop;
  typography: typeof typography;
}

export function createTheme(colors: ThemeColors): Theme {
  return {
    colors,
    spacing,
    radii,
    touchTarget,
    iconSizes,
    borderWidth,
    hitSlop,
    typography,
  };
}

export const theme: Theme = createTheme(lightColors);

export {
  borderWidth,
  darkColors,
  hitSlop,
  iconSizes,
  lightColors,
  radii,
  spacing,
  touchTarget,
  typography,
  type ThemeColors,
};
