import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';
import { NAV_ITEMS, type SectionKey } from './navigation';

interface Props {
  active: SectionKey;
  onSelect: (key: SectionKey) => void;
  layout: 'sidebar' | 'tabs';
}

function NavButton({
  label,
  icon,
  selected,
  onPress,
  compact,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
  compact: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      style={[
        styles.item,
        compact && styles.itemCompact,
        hovered && styles.itemHover,
        selected && styles.itemSelected,
        focused && styles.itemFocused,
      ]}
    >
      <Ionicons name={icon} size={18} color={selected ? colors.surface : colors.navy} />
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

export function PortalNav({ active, onSelect, layout }: Props) {
  const compact = layout === 'tabs';
  const items = NAV_ITEMS.map((item) => (
    <NavButton
      key={item.key}
      label={item.label}
      icon={item.icon}
      selected={active === item.key}
      onPress={() => onSelect(item.key)}
      compact={compact}
    />
  ));

  if (compact) {
    return (
      <View style={styles.tabsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
        >
          {items}
        </ScrollView>
      </View>
    );
  }
  return <View style={styles.sidebar}>{items}</View>;
}

const styles = StyleSheet.create({
  sidebar: {
    width: 248,
    padding: spacing.md,
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  tabsWrap: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabs: { padding: spacing.sm, gap: spacing.sm },
  item: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  itemCompact: { backgroundColor: colors.background },
  itemHover: { backgroundColor: colors.navySoft },
  itemSelected: { backgroundColor: colors.navy },
  itemFocused: { borderColor: colors.focus },
  label: { fontSize: 14, fontWeight: '600', color: colors.navy },
  labelSelected: { color: colors.surface },
});