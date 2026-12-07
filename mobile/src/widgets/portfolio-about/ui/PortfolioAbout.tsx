import { StyleSheet, Text, View } from 'react-native'
import type { PortfolioProfile } from '@/entities/portfolio/model/data'
import { SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

interface PortfolioAboutProps {
  profile: PortfolioProfile
}

export function PortfolioAbout({ profile }: PortfolioAboutProps) {
  return (
    <View style={styles.wrap}>
      <SectionLabel>Sobre mí</SectionLabel>
      <Text style={styles.title}>Una mirada que se construye antes del disparo.</Text>
      <Text style={styles.body}>{profile.longBio}</Text>

      <View style={styles.quoteCard}>
        <Text style={styles.quote}>“{profile.quote}”</Text>
      </View>

      <View style={styles.services}>
        {profile.services.map((service, index) => (
          <View key={service.title} style={styles.service}>
            <View style={styles.serviceTop}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceIndex}>{String(index + 1).padStart(2, '0')}</Text>
            </View>
            <Text style={styles.serviceDescription}>{service.description}</Text>
          </View>
        ))}
      </View>

      <SectionLabel style={styles.clientsLabel}>Clientes y publicaciones</SectionLabel>
      <View style={styles.clients}>
        {profile.clients.map((client) => (
          <View key={client} style={styles.clientChip}>
            <Text style={styles.clientText}>{client}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.xxxl, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: spacing.xxl },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 34, lineHeight: 38, marginTop: spacing.md },
  body: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: spacing.lg },
  quoteCard: { borderLeftWidth: 2, borderLeftColor: 'rgba(200,155,109,0.6)', paddingLeft: spacing.lg, marginTop: spacing.xl },
  quote: { color: colors.accent2, fontFamily: fonts.serif, fontSize: 20, lineHeight: 28 },
  services: { marginTop: spacing.xl, gap: spacing.sm },
  service: { backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.lg },
  serviceTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: spacing.md },
  serviceTitle: { color: colors.text, fontFamily: fonts.serif, fontSize: 20, flexShrink: 1 },
  serviceIndex: { color: colors.accent, fontSize: 9, letterSpacing: 1.4 },
  serviceDescription: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },
  clientsLabel: { marginTop: spacing.xxl },
  clients: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  clientChip: { borderWidth: 1, borderColor: colors.line, borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 7 },
  clientText: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase' },
})
