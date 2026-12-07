import type { ReactNode } from 'react'
import { StyleSheet, Text, type StyleProp, type TextStyle } from 'react-native'
import { colors } from '@/shared/theme'

interface SectionLabelProps {
  children: ReactNode
  style?: StyleProp<TextStyle>
}

export function SectionLabel({ children, style }: SectionLabelProps) {
  return <Text style={[styles.label, style]}>{children}</Text>
}

const styles = StyleSheet.create({
  label: {
    color: colors.muted,
    fontSize: 10,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
})
