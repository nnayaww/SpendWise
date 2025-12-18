import type { ColorSchemeName } from 'react-native';

/**
 * App-wide color scheme hook.
 *
 * This version is intentionally locked to "light" so that the UI
 * always stays in light mode regardless of the device theme.
 */
export function useColorScheme(): NonNullable<ColorSchemeName> {
  return 'light';
}
