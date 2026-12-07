import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { PHOTOGRAPHERS, SPECIES, type Photographer, type Species } from '@/entities/game/model'
import { Button, Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'
import { formatDistance, formatStars } from '../lib/scoring'
import { usePhotoHunt } from '../model/usePhotoHunt'
import { ChaseArena } from './ChaseArena'

export function CaptureGame() {
  const hunt = usePhotoHunt()
  const [selectedId, setSelectedId] = useState(PHOTOGRAPHERS[0].id)

  if (hunt.phase === 'intro') {
    return (
      <IntroScreen
        selectedId={selectedId}
        onSelect={setSelectedId}
        onStart={() => hunt.start(selectedId)}
        album={hunt.album}
      />
    )
  }

  if (hunt.phase === 'summary') {
    return <SummaryScreen hunt={hunt} onRestart={hunt.reset} />
  }

  return <HuntScreen hunt={hunt} />
}

function HuntScreen({ hunt }: { hunt: ReturnType<typeof usePhotoHunt> }) {
  const isLast = hunt.encounterIndex >= hunt.totalEncounters - 1

  return (
    <Screen scroll={false} contentStyle={styles.huntContent}>
      <View style={styles.huntRoot}>
        <View style={styles.header}>
          <View style={styles.headerCopy}>
            <SectionLabel>Persecución de campo</SectionLabel>
            <Text style={styles.huntTitle}>Fauna de luz.</Text>
          </View>
          <View style={styles.phaseBadge}>
            <Text style={styles.phaseText}>
              {hunt.encounterIndex + 1}/{hunt.totalEncounters} · {hunt.photographer.name.split(' ')[0]}
            </Text>
          </View>
        </View>

        <View style={styles.speciesRow}>
          <Text style={styles.speciesName}>{hunt.species.name}</Text>
          <Text style={styles.speciesBehavior}>{hunt.species.behaviorLabel}</Text>
          <View style={styles.speciesDots}>
            {SPECIES.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.speciesDot,
                  index < hunt.runCaptures.length && styles.speciesDotOn,
                  index === hunt.encounterIndex && styles.speciesDotCurrent,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.arenaWrap}>
          <ChaseArena
            key={hunt.encounterIndex}
            species={hunt.species}
            photographer={hunt.photographer}
            disabled={hunt.phase === 'result'}
            onShoot={hunt.registerShot}
            onCapture={hunt.capture}
          />
        </View>

        <Text style={styles.footerHint}>{hunt.species.hint}</Text>
        <Text style={styles.footerMeta}>
          Álbum {hunt.runCaptures.length}/{hunt.totalEncounters} · disparos {hunt.shots}
        </Text>

        {hunt.phase === 'result' && hunt.result ? (
          <ResultOverlay hunt={hunt} isLast={isLast} />
        ) : null}
      </View>
    </Screen>
  )
}

function ResultOverlay({ hunt, isLast }: { hunt: ReturnType<typeof usePhotoHunt>; isLast: boolean }) {
  const result = hunt.result
  if (!result) return null

  return (
    <View style={styles.overlay}>
      <View style={styles.resultCard}>
        <Text style={styles.resultOverline}>ESPECIE REGISTRADA</Text>
        <Text style={styles.resultEmoji}>{hunt.species.emoji}</Text>
        <Text style={styles.resultName}>{hunt.species.name}</Text>
        <Text style={styles.resultBehavior}>{hunt.species.behaviorLabel}</Text>
        <Text style={styles.resultStars}>{formatStars(result.stars)}</Text>

        <View style={styles.resultStats}>
          <ResultStat label="Distancia" value={formatDistance(result.distance)} />
          <ResultStat label="Precisión" value={`${result.total}%`} />
          <ResultStat label="Estrellas" value={`${result.stars}/3`} />
        </View>

        <Text style={styles.resultCritique}>{result.critique}</Text>
        <Text style={styles.resultLore}>{hunt.species.lore}</Text>

        <Button
          label={isLast ? 'Ver hoja de contactos' : 'Siguiente especie'}
          onPress={hunt.next}
          style={styles.resultButton}
        />
      </View>
    </View>
  )
}

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.resultStat}>
      <Text style={styles.resultStatValue}>{value}</Text>
      <Text style={styles.resultStatLabel}>{label}</Text>
    </View>
  )
}

function IntroScreen({
  selectedId,
  onSelect,
  onStart,
  album,
}: {
  selectedId: string
  onSelect: (id: string) => void
  onStart: () => void
  album: Record<string, number>
}) {
  const bestiaryCount = Object.keys(album).length
  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <SectionLabel>Captura en campo</SectionLabel>
          <Text style={styles.title}>Fauna de luz.</Text>
        </View>
        <View style={styles.phaseBadge}>
          <Text style={styles.phaseText}>Bestiario {bestiaryCount}/{SPECIES.length}</Text>
        </View>
      </View>

      <Text style={styles.introLead}>
        Los monstruos no se derriban: se documentan. Persigue a la especie por el set, gírate hacia
        ella y dispara cuando esté dentro de tu encuadre.
      </Text>

      <SectionLabel style={styles.blockLabel}>Elige tu avatar</SectionLabel>
      <View style={styles.photographerList}>
        {PHOTOGRAPHERS.map((photographer) => (
          <PhotographerCard
            key={photographer.id}
            photographer={photographer}
            active={photographer.id === selectedId}
            onPress={() => onSelect(photographer.id)}
          />
        ))}
      </View>

      <SectionLabel style={styles.blockLabel}>Encargo de campo</SectionLabel>
      <View style={styles.briefCard}>
        <Text style={styles.briefTitle}>Persigue · encuadra · dispara</Text>
        <Text style={styles.briefBody}>
          Arrastra el joystick para moverte. El monstruo huirá cuando te acerques: acorrálalo contra
          un borde y gírate hacia él. Sin límite de disparos; si fallas, se asusta y corre más.
        </Text>
        <View style={styles.chipRow}>
          {SPECIES.map((species) => (
            <View key={species.id} style={styles.speciesChip}>
              <Text style={styles.speciesChipEmoji}>{species.emoji}</Text>
              <Text style={styles.speciesChipName}>{species.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <Button label="Entrar al campo" onPress={onStart} style={styles.startButton} />
      <Bestiary album={album} />
    </Screen>
  )
}

function PhotographerCard({
  photographer,
  active,
  onPress,
}: {
  photographer: Photographer
  active: boolean
  onPress: () => void
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: active }}
      accessibilityLabel={`Fotógrafa ${photographer.name}`}
      style={({ pressed }) => [
        styles.photoCard,
        active && styles.photoCardActive,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.photoGlyph, { borderColor: photographer.accent }]}>
        <Text style={[styles.photoGlyphText, { color: photographer.accent }]}>{photographer.glyph}</Text>
      </View>
      <View style={styles.photoCopy}>
        <Text style={styles.photoName}>{photographer.name}</Text>
        <Text style={styles.photoRole}>{photographer.role}</Text>
        <Text style={styles.photoPerk}>{photographer.perk}</Text>
      </View>
    </Pressable>
  )
}

function Bestiary({ album }: { album: Record<string, number> }) {
  return (
    <View style={styles.bestiary}>
      <SectionLabel>Bestiario</SectionLabel>
      <Text style={styles.bestiaryTitle}>Tu archivo de campo.</Text>
      <View style={styles.bestiaryList}>
        {SPECIES.map((species: Species) => {
          const stars = album[species.id] ?? 0
          const seen = stars > 0
          return (
            <View key={species.id} style={[styles.bestiaryItem, !seen && styles.bestiaryItemLocked]}>
              <Text style={styles.bestiaryEmoji}>{seen ? species.emoji : '◌'}</Text>
              <View style={styles.bestiaryCopy}>
                <Text style={styles.bestiaryName}>{seen ? species.name : '???'}</Text>
                <Text style={styles.bestiaryLore} numberOfLines={2}>
                  {seen ? species.lore : 'Aún no registrada. Sal al campo.'}
                </Text>
              </View>
              <Text style={styles.bestiaryStars}>{seen ? formatStars(stars) : '—'}</Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

function SummaryScreen({
  hunt,
  onRestart,
}: {
  hunt: ReturnType<typeof usePhotoHunt>
  onRestart: () => void
}) {
  const captured = hunt.runCaptures.length
  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <SectionLabel>Expedición cerrada</SectionLabel>
          <Text style={styles.title}>Hoja de contactos.</Text>
        </View>
      </View>

      <View style={styles.summaryHero}>
        <Text style={styles.summaryNumber}>
          {captured}/{hunt.totalEncounters}
        </Text>
        <Text style={styles.summaryLabel}>especies registradas</Text>
        <Text style={styles.summaryMeta}>
          {hunt.shots} disparos · avatar {hunt.photographer.name}
        </Text>
      </View>

      <View style={styles.bestiaryList}>
        {SPECIES.map((species) => {
          const stars = hunt.album[species.id] ?? 0
          const seen = hunt.runCaptures.includes(species.id)
          return (
            <View key={species.id} style={styles.bestiaryItem}>
              <Text style={styles.bestiaryEmoji}>{seen ? species.emoji : '◌'}</Text>
              <View style={styles.bestiaryCopy}>
                <Text style={styles.bestiaryName}>{species.name}</Text>
                <Text style={styles.bestiaryLore} numberOfLines={2}>
                  {seen ? 'Registrada en esta expedición.' : 'Se escapó del encuadre.'}
                </Text>
              </View>
              <Text style={styles.bestiaryStars}>{seen ? formatStars(stars) : '—'}</Text>
            </View>
          )
        })}
      </View>

      <Text style={styles.summaryQuote}>“{hunt.photographer.quote}”</Text>

      <Button label="Volver al inicio" onPress={onRestart} style={styles.summaryButton} />
    </Screen>
  )
}

const styles = StyleSheet.create({
  huntContent: { paddingBottom: 16 },
  huntRoot: { flex: 1, position: 'relative' },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  headerCopy: { flex: 1 },
  title: {
    color: colors.text,
    fontFamily: fonts.serif,
    fontSize: 38,
    lineHeight: 41,
    marginTop: spacing.sm,
  },
  huntTitle: {
    color: colors.text,
    fontFamily: fonts.serif,
    fontSize: 30,
    lineHeight: 33,
    marginTop: 4,
  },
  phaseBadge: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginTop: 4,
  },
  phaseText: { color: colors.accent, fontSize: 8, letterSpacing: 1.2, textTransform: 'uppercase' },

  speciesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  speciesName: { color: colors.text, fontFamily: fonts.serif, fontSize: 18 },
  speciesBehavior: {
    color: colors.muted,
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  speciesDots: { flexDirection: 'row', gap: 4, marginLeft: 'auto' },
  speciesDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(245,241,234,0.18)',
  },
  speciesDotOn: { backgroundColor: colors.accent },
  speciesDotCurrent: { backgroundColor: colors.accent2 },

  arenaWrap: { flex: 1, minHeight: 260 },
  footerHint: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  footerMeta: {
    color: 'rgba(245,241,234,0.45)',
    fontSize: 8,
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: 3,
  },

  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(11,9,7,0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  resultCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  resultOverline: { color: colors.accent, fontSize: 8, letterSpacing: 1.6, textTransform: 'uppercase' },
  resultEmoji: { fontSize: 64, marginTop: spacing.sm },
  resultName: { color: colors.text, fontFamily: fonts.serif, fontSize: 30, marginTop: 2 },
  resultBehavior: {
    color: colors.muted,
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  resultStars: { color: colors.accent, fontSize: 20, letterSpacing: 4, marginTop: spacing.sm },
  resultStats: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.md },
  resultStat: { alignItems: 'center', minWidth: 56 },
  resultStatValue: { color: colors.accent2, fontFamily: fonts.serif, fontSize: 20 },
  resultStatLabel: {
    color: colors.muted,
    fontSize: 7,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  resultCritique: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 18,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  resultLore: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  resultButton: { marginTop: spacing.lg, alignSelf: 'stretch' },

  introLead: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: spacing.md },
  blockLabel: { marginTop: spacing.xl },
  photographerList: { marginTop: spacing.md, gap: spacing.sm },
  photoCard: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panel,
  },
  photoCardActive: { borderColor: colors.accent, backgroundColor: '#26201a' },
  pressed: { opacity: 0.88 },
  photoGlyph: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bgSoft,
  },
  photoGlyphText: { fontSize: 18 },
  photoCopy: { flex: 1 },
  photoName: { color: colors.text, fontFamily: fonts.serif, fontSize: 20 },
  photoRole: {
    color: colors.accent2,
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  photoPerk: { color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: 4 },

  briefCard: {
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panel,
  },
  briefTitle: { color: colors.text, fontFamily: fonts.serif, fontSize: 22 },
  briefBody: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },
  chipRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg, flexWrap: 'wrap' },
  speciesChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panel2,
  },
  speciesChipEmoji: { fontSize: 14 },
  speciesChipName: { color: colors.text, fontSize: 10, letterSpacing: 0.6 },
  startButton: { marginTop: spacing.xl },

  bestiary: {
    marginTop: spacing.xxxl,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: spacing.xl,
  },
  bestiaryTitle: { color: colors.text, fontFamily: fonts.serif, fontSize: 24, marginTop: spacing.sm },
  bestiaryList: { marginTop: spacing.lg, gap: spacing.sm },
  bestiaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panel,
  },
  bestiaryItemLocked: { opacity: 0.65 },
  bestiaryEmoji: { fontSize: 28, width: 36, textAlign: 'center' },
  bestiaryCopy: { flex: 1 },
  bestiaryName: { color: colors.text, fontFamily: fonts.serif, fontSize: 18 },
  bestiaryLore: { color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: 2 },
  bestiaryStars: {
    color: colors.accent,
    fontSize: 12,
    letterSpacing: 2,
    minWidth: 44,
    textAlign: 'right',
  },

  summaryHero: {
    marginTop: spacing.xl,
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.line,
  },
  summaryNumber: { color: colors.accent2, fontFamily: fonts.serif, fontSize: 54, lineHeight: 58 },
  summaryLabel: {
    color: colors.muted,
    fontSize: 10,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginTop: 6,
  },
  summaryMeta: { color: colors.text, fontSize: 12, marginTop: spacing.md },
  summaryQuote: {
    color: colors.muted,
    fontFamily: fonts.serif,
    fontSize: 16,
    lineHeight: 24,
    fontStyle: 'italic',
    marginTop: spacing.xl,
    textAlign: 'center',
  },
  summaryButton: { marginTop: spacing.xl },
})
