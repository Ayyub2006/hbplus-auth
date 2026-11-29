import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../constants/theme';

export function BrandMark({ size = 56 }: { size?: number }) {
  return (
    <View
      style={[styles.mark, { width: size, height: size }]}
      accessibilityRole="image"
      accessibilityLabel="HB+ logo"
    >
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>HB+</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    backgroundColor: colors.navy,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: colors.surface, fontWeight: '800' },
});