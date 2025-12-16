import { useMemo } from "react";
import { useWindowDimensions, ViewStyle } from "react-native";

export function useResponsiveLayout() {
  const dimensions = useWindowDimensions();

  return useMemo(() => {
    const { width, height, scale, fontScale } = dimensions;
    const isTablet = width >= 768;
    const isLargeScreen = width >= 1024;
    const isDesktop = width >= 1280;

    const horizontalGutter = isDesktop
      ? 72
      : isLargeScreen
      ? 56
      : isTablet
      ? 32
      : width >= 480
      ? 24
      : 16;

    const constrainedWidth = Math.min(1280, width);

    const constrained: ViewStyle = {
      width: "100%" as const,
      maxWidth: constrainedWidth,
      alignSelf: "center",
    };

    return {
      width,
      height,
      scale,
      fontScale,
      isTablet,
      isLargeScreen,
      isDesktop,
      horizontalGutter,
      constrainedWidth,
      paddedContainer: {
        ...constrained,
        paddingHorizontal: horizontalGutter,
      },
      constrained,
    };
  }, [dimensions]);
}
