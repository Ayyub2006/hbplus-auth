import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, type DimensionValue } from 'react-native';
import { colors, radius } from '../../constants/theme';

export function Skeleton({
  height = 16,
  width = '100%',
}: {
  height?: number;
  width?: DimensionValue;
}) {
  const [opacity] = useState(() => new Animated.Value(0.5));

  useEffect(() => {
    const native = Platform.OS !== 'web';
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: native }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: native }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return <Animated.View style={[styles.base, { height, width, opacity }]} accessibilityElementsHidden />;
}

const styles = StyleSheet.create({
  base: { backgroundColor: colors.border, borderRadius: radius.sm },
});