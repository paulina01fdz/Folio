import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import { Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, spacing } from '@/shared/theme'

export default function NotFoundScreen() {
  return (
    <Screen scroll={false}>
      <View style={styles.wrap}>
        <SectionLabel>404</SectionLabel>
        <Text style={styles.title}>Esta escena no existe.</Text>
        <Text style={styles.body}>La ruta que buscas no forma parte del prototipo de Folio.</Text>
        <Link href="/" style={styles.link}>
          Volver al portafolio →
        </Link>
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 34, marginTop: spacing.md, textAlign: 'center' },
  body: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: spacing.md, textAlign: 'center', maxWidth: 280 },
  link: { color: colors.accent, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', marginTop: spacing.xl },
})
