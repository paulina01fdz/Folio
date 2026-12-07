import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native'
import { colors, fonts, radius, spacing } from '@/shared/theme'

interface ButtonProps {
  label: string
  onPress?: () => void
  variant?: 'primary' | 'secondary'
  style?: StyleProp<ViewStyle>
}

export function Button({ label, onPress, variant = 'primary', style }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.label, variant === 'primary' ? styles.primaryLabel : styles.secondaryLabel]}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.full,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primary: { backgroundColor: colors.accent, borderColor: colors.accent },
  secondary: { backgroundColor: colors.panel2, borderColor: colors.line },
  pressed: { opacity: 0.78 },
  label: { fontFamily: fonts.sans, fontSize: 13, fontWeight: '600' },
  primaryLabel: { color: colors.ink },
  secondaryLabel: { color: colors.text },
})
