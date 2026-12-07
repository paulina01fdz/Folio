import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Linking, StyleSheet, Text, View } from 'react-native'
import type { PortfolioProfile } from '@/entities/portfolio/model/data'
import { Button, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

interface PortfolioHeaderProps {
  profile: PortfolioProfile
}

const overlayColors = ['rgba(11,9,7,0)', 'rgba(11,9,7,0.92)'] as const

export function PortfolioHeader({ profile }: PortfolioHeaderProps) {
  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.brand}>Folio</Text>
        <View style={styles.status}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{profile.availability}</Text>
        </View>
      </View>

      <SectionLabel style={styles.eyebrow}>Portafolio · {profile.role}</SectionLabel>
      <Text style={styles.title}>
        Luz que <Text style={styles.accent}>se queda</Text>.
      </Text>
      <Text style={styles.bio}>{profile.bio}</Text>

      <View style={styles.portraitCard}>
        <Image
          source={{ uri: profile.portrait }}
          style={styles.portrait}
          contentFit="cover"
          transition={350}
          cachePolicy="memory-disk"
        />
        <LinearGradient colors={overlayColors} locations={[0.25, 1]} style={StyleSheet.absoluteFill} />
        <View style={styles.portraitCaption}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
          <Text style={styles.quote}>“{profile.quote}”</Text>
        </View>
        <View style={styles.baseBadge}>
          <SectionLabel style={styles.baseLabel}>Base</SectionLabel>
          <Text style={styles.baseValue}>{profile.location}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        {profile.stats.map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Button label="Hablemos de tu proyecto" onPress={() => Linking.openURL(`mailto:${profile.email}`)} />
        <Button
          variant="secondary"
          label="Instagram"
          onPress={() => Linking.openURL('https://instagram.com')}
          style={styles.secondaryAction}
        />
      </View>

      <View style={styles.scrollHint}>
        <View style={styles.scrollLine} />
        <Text style={styles.scrollText}>Trabajos seleccionados</Text>
        <Text style={styles.scrollArrow}>↓</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.xl },
  brand: { color: colors.text, fontFamily: fonts.serif, fontSize: 28, letterSpacing: -0.5 },
  status: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.line, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 6, maxWidth: '62%' },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.success, marginRight: 6 },
  statusText: { color: colors.muted, fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase' },
  eyebrow: { marginBottom: spacing.md },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 50, lineHeight: 52, letterSpacing: -1.4 },
  accent: { color: colors.accent },
  bio: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: spacing.lg, maxWidth: 520 },
  portraitCard: { marginTop: spacing.xxl, borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.panel },
  portrait: { width: '100%', height: 430 },
  portraitCaption: { position: 'absolute', left: spacing.xl, right: spacing.xl, bottom: spacing.xl },
  name: { color: colors.text, fontFamily: fonts.serif, fontSize: 30 },
  role: { color: 'rgba(245,241,234,0.65)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', marginTop: 3 },
  quote: { color: 'rgba(245,241,234,0.8)', fontSize: 13, lineHeight: 20, marginTop: spacing.md, maxWidth: 320 },
  baseBadge: { position: 'absolute', left: -1, bottom: 20, backgroundColor: 'rgba(18,16,14,0.92)', borderWidth: 1, borderColor: colors.line, borderLeftWidth: 0, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderTopRightRadius: radius.md, borderBottomRightRadius: radius.md },
  baseLabel: { fontSize: 8 },
  baseValue: { color: colors.text, fontSize: 12, marginTop: 2 },
  statsRow: { flexDirection: 'row', marginTop: spacing.xl, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line },
  stat: { flex: 1, paddingVertical: spacing.lg, paddingRight: spacing.sm },
  statValue: { color: colors.accent2, fontFamily: fonts.serif, fontSize: 28 },
  statLabel: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', marginTop: 2 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xl },
  secondaryAction: { marginLeft: 0 },
  scrollHint: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xxl },
  scrollLine: { width: 28, height: 1, backgroundColor: colors.accent },
  scrollText: { color: colors.accent, fontSize: 10, letterSpacing: 1.6, textTransform: 'uppercase' },
  scrollArrow: { color: colors.accent, fontSize: 14, marginLeft: 'auto' },
})
