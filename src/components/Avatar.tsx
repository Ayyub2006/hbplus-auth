import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

interface Props {
  uri: string | null;
  name: string;
  size?: number;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? '?').slice(0, 2);
  return letters.toUpperCase();
}

export function Avatar({ uri, name, size = 72 }: Props) {
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const showImage = !!uri && failedUri !== uri;
  const dimension = { width: size, height: size, borderRadius: size / 2 };

  return (
    <View
      style={[styles.base, dimension]}
      accessibilityRole="image"
      accessibilityLabel={`Profile picture of ${name}`}
    >
      {showImage ? (
        <Image
          source={{ uri }}
          style={dimension}
          onError={() => setFailedUri(uri)}
        />
      ) : (
        <Text style={[styles.initials, { fontSize: size * 0.36 }]}>{initialsOf(name)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  initials: { color: colors.surface, fontWeight: '700' },
});