/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors, Palette } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}

/**
 * Convenience hook for mapping the app `Palette` to the current system theme.
 * Use this instead of hard‑coding light colors so screens automatically
 * follow the device light / dark mode.
 */
export function useAppPalette() {
  const scheme = useColorScheme() ?? 'light';
  const isDark = scheme === 'dark';

  return {
    scheme,
    isDark,
    background: isDark ? Palette.backgroundDark : Palette.backgroundLight,
    card: isDark ? Palette.cardDark : Palette.cardLight,
    text: isDark ? Palette.textDark : Palette.textLight,
    muted: isDark ? Palette.mutedDark : Palette.mutedLight,
    border: isDark ? Palette.borderDark : Palette.borderLight,
    primary: Palette.primary,
    secondary: Palette.secondary,
    success: Palette.success,
    warning: Palette.warning,
    danger: Palette.danger,
  };
}
