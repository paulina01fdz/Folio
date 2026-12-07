import { useMemo, useState } from 'react'
import { router } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native'
import {
  portfolioCategories,
  portfolioProfile,
  portfolioWorks,
} from '@/entities/portfolio/model/data'
import { PortfolioCarousel } from '@/features/portfolio-carousel/ui/PortfolioCarousel'
import { PortfolioAbout } from '@/widgets/portfolio-about/ui/PortfolioAbout'
import { PortfolioHeader } from '@/widgets/portfolio-header/ui/PortfolioHeader'
import { Button, Chip, Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

const contactGradient = ['rgba(200,155,109,0.24)', 'rgba(33,28,24,0.95)'] as const

export default function PortfolioScreen() {
  const [filter, setFilter] = useState('Todos')

  const filteredWorks = useMemo(
    () => (filter === 'Todos' ? portfolioWorks : portfolioWorks.filter((work) => work.category === filter)),
    [filter],
  )

  return (
    <Screen>
      <PortfolioHeader profile={portfolioProfile} />

      <View style={styles.worksHeader}>
        <View style={styles.worksTitleRow}>
          <View style={styles.worksTitleCopy}>
            <SectionLabel>Trabajos seleccionados</SectionLabel>
            <Text style={styles.worksTitle}>Historias que empiezan por la luz.</Text>
          </View>
          <Text style={styles.worksCount}>{String(filteredWorks.length).padStart(2, '0')} proyectos</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
          style={styles.filtersWrap}
        >
          {portfolioCategories.map((category) => (
            <Chip
              key={category}
              label={category}
              active={filter === category}
              onPress={() => setFilter(category)}
            />
          ))}
        </ScrollView>
      </View>

      <PortfolioCarousel
        key={filter}
        works={filteredWorks}
        onOpenWork={(work) => router.push({ pathname: '/work/[id]', params: { id: work.id } })}
      />

      <PortfolioAbout profile={portfolioProfile} />

      <LinearGradient
        colors={contactGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.contactCard}
      >
        <SectionLabel>Siguiente paso</SectionLabel>
        <Text style={styles.contactTitle}>¿Tienes una historia que necesita luz?</Text>
        <Text style={styles.contactBody}>
          Cuéntame la idea, las fechas y el lugar. Te respondo con una propuesta de dirección de
          fotografía y un primer esquema de iluminación.
        </Text>
        <View style={styles.contactActions}>
          <Button
            label="Escribir a Lucía"
            onPress={() => Linking.openURL(`mailto:${portfolioProfile.email}`)}
          />
          <Button
            variant="secondary"
            label="Ver proyectos"
            onPress={() => router.push('/projects')}
          />
        </View>
        <Text style={styles.contactEmail}>{portfolioProfile.email}</Text>
      </LinearGradient>

      <Text style={styles.footer}>Folio · app móvil · datos mock para prototipo</Text>
    </Screen>
  )
}

const styles = StyleSheet.create({
  worksHeader: { marginTop: spacing.xxxl },
  worksTitleRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: spacing.md },
  worksTitleCopy: { flex: 1 },
  worksTitle: { color: colors.text, fontFamily: fonts.serif, fontSize: 32, lineHeight: 36, marginTop: spacing.sm },
  worksCount: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', paddingBottom: 4 },
  filtersWrap: { marginTop: spacing.lg },
  filters: { paddingRight: spacing.lg },
  contactCard: {
    marginTop: spacing.xxxl,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.xl,
    padding: spacing.xl,
  },
  contactTitle: { color: colors.text, fontFamily: fonts.serif, fontSize: 30, lineHeight: 34, marginTop: spacing.md },
  contactBody: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: spacing.md },
  contactActions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xl },
  contactEmail: { color: colors.accent, fontSize: 11, letterSpacing: 1.2, marginTop: spacing.lg },
  footer: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', textAlign: 'center', marginTop: spacing.xxxl },
})
