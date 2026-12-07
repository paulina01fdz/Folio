import { Pressable, StyleSheet, Text } from 'react-native'
import { colors, fonts, radius, spacing } from '@/shared/theme'

interface ChipProps {
  label: string
  active?: boolean
  onPress?: () => void
}

export function Chip({ label, active = false, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        active ? styles.active : styles.inactive,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, active ? styles.activeLabel : styles.inactiveLabel]}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.full,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  active: { backgroundColor: colors.accent, borderColor: colors.accent },
  inactive: { backgroundColor: 'transparent', borderColor: colors.line },
  pressed: { opacity: 0.75 },
  label: {
    fontFamily: fonts.sans,
    fontSize: 10,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  activeLabel: { color: colors.ink },
  inactiveLabel: { color: colors.muted },
})
