import { useRef, useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import type { PortfolioWork } from '@/entities/portfolio/model/data'
import { colors, fonts, radius, spacing } from '@/shared/theme'

interface PortfolioCarouselProps {
  works: PortfolioWork[]
  onOpenWork: (work: PortfolioWork) => void
}

const GAP = 12
const overlayColors = ['rgba(11,9,7,0.05)', 'rgba(11,9,7,0.94)'] as const

export function PortfolioCarousel({ works, onOpenWork }: PortfolioCarouselProps) {
  const { width } = useWindowDimensions()
  const listRef = useRef<FlatList<PortfolioWork>>(null)
  const [active, setActive] = useState(0)
  const cardWidth = Math.min(width - 32, 560)
  const horizontalPadding = Math.max(16, (width - cardWidth) / 2)
  const snap = cardWidth + GAP

  if (works.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No hay trabajos en esta categoría.</Text>
      </View>
    )
  }

  return (
    <View style={styles.wrap}>
      <FlatList
        ref={listRef}
        data={works}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={snap}
        snapToAlignment="start"
        disableIntervalMomentum
        contentContainerStyle={{ paddingHorizontal: horizontalPadding, gap: GAP }}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / snap)
          setActive(Math.max(0, Math.min(index, works.length - 1)))
        }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onOpenWork(item)}
            accessibilityRole="button"
            accessibilityLabel={`Ver ficha de ${item.title}`}
            style={({ pressed }) => [styles.card, { width: cardWidth }, pressed && styles.pressed]}
          >
            <Image
              source={{ uri: item.cover }}
              style={styles.image}
              contentFit="cover"
              transition={300}
              cachePolicy="memory-disk"
            />
            <LinearGradient colors={overlayColors} locations={[0.2, 1]} style={StyleSheet.absoluteFill} />

            <View style={styles.topBar}>
              <Text style={styles.counter}>
                {String(works.indexOf(item) + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
              </Text>
              <View style={styles.topDivider} />
              <Text style={styles.client} numberOfLines={1}>
                {item.client}
              </Text>
            </View>

            <View style={styles.caption}>
              <Text style={styles.meta}>
                {item.category} · {item.year} · {item.location}
              </Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description} numberOfLines={3}>
                {item.description}
              </Text>
              <View style={styles.tagRow}>
                {item.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.open}>Ver ficha →</Text>
            </View>
          </Pressable>
        )}
      />

      <View style={styles.dotsRow}>
        <View style={styles.dots}>
          {works.map((work, index) => (
            <View
              key={work.id}
              style={[styles.dot, index === active ? styles.dotActive : styles.dotInactive]}
            />
          ))}
        </View>
        <Text style={styles.hint}>Desliza para explorar</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: -spacing.lg, marginTop: spacing.lg },
  card: {
    height: 500,
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panel,
  },
  pressed: { opacity: 0.92 },
  image: { width: '100%', height: '100%' },
  topBar: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.32)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    alignSelf: 'flex-start',
  },
  counter: { color: 'rgba(255,255,255,0.85)', fontSize: 9, letterSpacing: 1.4 },
  topDivider: { width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.25)' },
  client: { color: 'rgba(255,255,255,0.75)', fontSize: 9, letterSpacing: 1.4, textTransform: 'uppercase', flexShrink: 1 },
  caption: { position: 'absolute', left: spacing.xl, right: spacing.xl, bottom: spacing.xl },
  meta: { color: colors.accent2, fontSize: 9, letterSpacing: 1.6, textTransform: 'uppercase' },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 38, lineHeight: 42, marginTop: spacing.sm },
  description: { color: 'rgba(245,241,234,0.72)', fontSize: 13, lineHeight: 20, marginTop: spacing.sm },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.md },
  tag: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.16)', borderRadius: radius.full, paddingHorizontal: 9, paddingVertical: 4 },
  tagText: { color: 'rgba(255,255,255,0.72)', fontSize: 8, letterSpacing: 1.2, textTransform: 'uppercase' },
  open: { color: colors.accent, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase', marginTop: spacing.lg },
  dotsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, marginTop: spacing.md },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { height: 3, borderRadius: 2 },
  dotActive: { width: 22, backgroundColor: colors.accent },
  dotInactive: { width: 8, backgroundColor: 'rgba(255,255,255,0.22)' },
  hint: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase' },
  empty: { borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.xl, alignItems: 'center' },
  emptyText: { color: colors.muted, fontSize: 13 },
})
