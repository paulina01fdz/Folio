import { router, useLocalSearchParams } from 'expo-router'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { getPortfolioWork } from '@/entities/portfolio/model/data'
import { Button, Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

const overlayColors = ['rgba(11,9,7,0)', 'rgba(11,9,7,0.9)'] as const

export default function WorkDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>()
  const work = getPortfolioWork(Array.isArray(id) ? id[0] : id)

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back} accessibilityRole="button">
        <Text style={styles.backText}>← Volver al portafolio</Text>
      </Pressable>

      <View style={styles.coverCard}>
        <Image
          source={{ uri: work.cover }}
          style={styles.cover}
          contentFit="cover"
          transition={300}
          cachePolicy="memory-disk"
        />
        <LinearGradient colors={overlayColors} locations={[0.2, 1]} style={StyleSheet.absoluteFill} />
        <View style={styles.coverCaption}>
          <Text style={styles.meta}>
            {work.category} · {work.year}
          </Text>
          <Text style={styles.title}>{work.title}</Text>
          <Text style={styles.client}>
            {work.client} · {work.location}
          </Text>
        </View>
      </View>

      <SectionLabel style={styles.label}>Sobre la serie</SectionLabel>
      <Text style={styles.body}>{work.description}</Text>

      <View style={styles.tags}>
        {work.tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <View style={styles.paletteRow}>
        <SectionLabel>Paleta</SectionLabel>
        <View style={styles.palette}>
          {work.palette.map((color) => (
            <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
          ))}
        </View>
      </View>

      <Text style={styles.credits}>{work.credits}</Text>

      {work.projectId && (
        <Button
          label="Abrir proyecto en el móvil"
          onPress={() =>
            router.push({ pathname: '/project/[id]', params: { id: work.projectId as string } })
          }
          style={styles.action}
        />
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start', marginTop: spacing.md, paddingVertical: spacing.sm },
  backText: { color: colors.muted, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' },
  coverCard: { marginTop: spacing.md, height: 440, borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.panel },
  cover: { width: '100%', height: '100%' },
  coverCaption: { position: 'absolute', left: spacing.xl, right: spacing.xl, bottom: spacing.xl },
  meta: { color: colors.accent2, fontSize: 9, letterSpacing: 1.6, textTransform: 'uppercase' },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 40, lineHeight: 43, marginTop: spacing.sm },
  client: { color: 'rgba(245,241,234,0.68)', fontSize: 11, marginTop: spacing.sm },
  label: { marginTop: spacing.xxl },
  body: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: spacing.md },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xl },
  tag: { borderWidth: 1, borderColor: colors.line, borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 6 },
  tagText: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase' },
  paletteRow: { marginTop: spacing.xl, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  palette: { flexDirection: 'row', gap: 6 },
  swatch: { width: 24, height: 24, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  credits: { color: colors.muted, fontSize: 11, lineHeight: 18, marginTop: spacing.xl, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: spacing.lg },
  action: { marginTop: spacing.xl, alignSelf: 'flex-start' },
})
