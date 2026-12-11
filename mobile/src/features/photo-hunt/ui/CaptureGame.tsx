import { StyleSheet, Text, View } from 'react-native'
import { FOLIO, MONSTER_LIST, type CaptureCard } from '@/entities/game/model'
import { Button, Screen, SectionLabel } from '@/shared/ui'
import { fonts, radius, spacing } from '@/shared/theme'
import { formatScore, hearts } from '../lib/scoring'
import { usePhotoHunt } from '../model/usePhotoHunt'
import { ChaseArena } from './ChaseArena'

export function CaptureGame() {
  const hunt = usePhotoHunt()

  if (hunt.phase === 'intro') {
    return <IntroScreen gallery={hunt.gallery} onStart={hunt.start} />
  }

  if (hunt.phase === 'summary' && hunt.lastResult) {
    return <SummaryScreen result={hunt.lastResult} gallery={hunt.gallery} onRestart={hunt.reset} />
  }

  return (
    <Screen scroll={false} contentStyle={styles.playContent}>
      <View style={styles.playRoot}>
        <View style={styles.headerRow}>
          <View style={styles.headerCopy}>
            <SectionLabel>Shutter Quest</SectionLabel>
            <Text style={styles.title}>Cazador de monstruos.</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>MODO VISOR</Text>
          </View>
        </View>
        <ChaseArena onFinish={hunt.finish} />
      </View>
    </Screen>
  )
}

function IntroScreen({ gallery, onStart }: { gallery: CaptureCard[]; onStart: () => void }) {
  return (
    <Screen contentStyle={styles.screenContent}>
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <SectionLabel>Shutter Quest</SectionLabel>
          <Text style={styles.title}>Cazador de monstruos.</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>FOTO · FLASH</Text>
        </View>
      </View>

      <Text style={styles.lead}>
        Eres un fotógrafo en un set oscuro. Persigue criaturas de sombra y luz por las plataformas y
        cázalas con el <Text style={styles.leadAccent}>flash de tu cámara</Text>.
      </Text>

      <View style={styles.briefCard}>
        <Text style={styles.briefTitle}>Cómo se juega</Text>
        <Text style={styles.briefBody}>◀ ▶  Camina por el escenario (lado izquierdo).</Text>
        <Text style={styles.briefBody}>SALTAR  Evita golpes y encuadra a media altura.</Text>
        <Text style={styles.briefBody}>FLASH  Dispara el haz de luz. En el punto ideal marca ¡NÍTIDA!.</Text>
        <Text style={styles.briefBody}>Tocar un monstruo sin cegarlo te quita 1 vida.</Text>
      </View>

      <SectionLabel style={styles.blockLabel}>Monstruos</SectionLabel>
      <View style={styles.monsterList}>
        {MONSTER_LIST.map((m) => (
          <View key={m.id} style={styles.monsterCard}>
            <Text style={styles.monsterEmoji}>{m.emoji}</Text>
            <View style={styles.monsterCopy}>
              <Text style={styles.monsterName}>{m.name}</Text>
              <Text style={styles.monsterHint}>{m.hint}</Text>
            </View>
            <Text style={styles.monsterHp}>{'◆'.repeat(m.hp)}</Text>
          </View>
        ))}
      </View>

      <SectionLabel style={styles.blockLabel}>Ítems</SectionLabel>
      <View style={styles.itemsRow}>
        <View style={styles.itemChip}>
          <Text style={styles.itemChipEmoji}>🔋</Text>
          <Text style={styles.itemChipText}>Batería: recarga el flash</Text>
        </View>
        <View style={styles.itemChip}>
          <Text style={styles.itemChipEmoji}>🎞️</Text>
          <Text style={styles.itemChipText}>Carrete/Lente: más alcance y puntos</Text>
        </View>
      </View>

      <Button label="Entrar al set" onPress={onStart} style={styles.startButton} />

      <Gallery gallery={gallery} />
    </Screen>
  )
}

function Gallery({ gallery }: { gallery: CaptureCard[] }) {
  return (
    <View style={styles.gallery}>
      <SectionLabel>Galería de capturas</SectionLabel>
      <Text style={styles.galleryTitle}>Tu archivo de contacto.</Text>
      {gallery.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>◌</Text>
          <Text style={styles.emptyText}>Aún no hay capturas. Sal al set y dispara el flash.</Text>
        </View>
      ) : (
        <View style={styles.galleryList}>
          {gallery.slice(0, 12).map((card) => (
            <View key={card.id} style={styles.captureCard}>
              <View style={styles.captureTop}>
                <Text style={styles.captureEmoji}>{card.emoji}</Text>
                <View style={styles.captureMeta}>
                  <Text style={styles.captureName}>{card.name}</Text>
                  <Text style={styles.captureKind}>{card.kind}</Text>
                </View>
                {card.nitida ? <Text style={styles.captureNitida}>¡NÍTIDA!</Text> : null}
              </View>
              <View style={styles.captureBottom}>
                <Text style={styles.capturePoints}>+{card.points} pts</Text>
                <Text style={styles.captureTime}>{card.when}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  )
}

function SummaryScreen({
  result,
  gallery,
  onRestart,
}: {
  result: { score: number; captures: CaptureCard[]; monstersDefeated: number; shots: number; reason: 'cleared' | 'lives' }
  gallery: CaptureCard[]
  onRestart: () => void
}) {
  const cleared = result.reason === 'cleared'
  return (
    <Screen contentStyle={styles.screenContent}>
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <SectionLabel>{cleared ? 'Set despejado' : 'Fin de rollo'}</SectionLabel>
          <Text style={styles.title}>{cleared ? 'Captura completa.' : 'Te quedaste sin vidas.'}</Text>
        </View>
      </View>

      <View style={styles.summaryHero}>
        <Text style={styles.summaryScore}>{formatScore(result.score)}</Text>
        <Text style={styles.summaryLabel}>puntuación</Text>
        <Text style={styles.summaryMeta}>
          {result.monstersDefeated} monstruos · {result.captures.filter((c) => c.nitida).length} nítidas · {result.shots} disparos
        </Text>
      </View>

      <SectionLabel style={styles.blockLabel}>Capturas del rollo</SectionLabel>
      {result.captures.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>◌</Text>
          <Text style={styles.emptyText}>Ningún monstruo capturado en este intento.</Text>
        </View>
      ) : (
        <View style={styles.galleryList}>
          {result.captures.map((card) => (
            <View key={card.id} style={styles.captureCard}>
              <View style={styles.captureTop}>
                <Text style={styles.captureEmoji}>{card.emoji}</Text>
                <View style={styles.captureMeta}>
                  <Text style={styles.captureName}>{card.name}</Text>
                  <Text style={styles.captureKind}>{card.kind}</Text>
                </View>
                {card.nitida ? <Text style={styles.captureNitida}>¡NÍTIDA!</Text> : null}
              </View>
              <View style={styles.captureBottom}>
                <Text style={styles.capturePoints}>+{card.points} pts</Text>
                <Text style={styles.captureTime}>{card.when}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.summaryNote}>
        {cleared ? 'El jefe fue revelado. Buen ojo, fotógrafo.' : 'Vuelve al set: los monstruos siguen ahí.'}
      </Text>

      <Button label="Volver al menú" onPress={onRestart} style={styles.startButton} />
      <Gallery gallery={gallery} />
    </Screen>
  )
}

const styles = StyleSheet.create({
  screenContent: { backgroundColor: FOLIO.bg },
  playContent: { paddingBottom: 16, backgroundColor: FOLIO.bg },
  playRoot: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  headerCopy: { flex: 1 },
  title: {
    color: FOLIO.text,
    fontFamily: fonts.serif,
    fontSize: 34,
    lineHeight: 38,
    marginTop: spacing.xs,
  },
  badge: {
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.4)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginTop: 6,
    backgroundColor: 'rgba(36,27,23,0.7)',
  },
  badgeText: { color: FOLIO.warm, fontSize: 8, letterSpacing: 1.4, fontFamily: fonts.sans },
  lead: {
    color: FOLIO.muted,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: fonts.sans,
    marginTop: spacing.sm,
  },
  leadAccent: { color: FOLIO.cyan, fontWeight: '700' },
  briefCard: {
    marginTop: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.28)',
    backgroundColor: FOLIO.platform,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: 8,
  },
  briefTitle: { color: FOLIO.text, fontFamily: fonts.serif, fontSize: 20, marginBottom: 4 },
  briefBody: { color: FOLIO.muted, fontSize: 12, lineHeight: 18, fontFamily: fonts.sans },
  blockLabel: { marginTop: spacing.xl },

  monsterList: { marginTop: spacing.md, gap: 10 },
  monsterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.2)',
    backgroundColor: 'rgba(36,27,23,0.72)',
  },
  monsterEmoji: { fontSize: 28, width: 36, textAlign: 'center' },
  monsterCopy: { flex: 1 },
  monsterName: { color: FOLIO.text, fontSize: 14, fontWeight: '700', fontFamily: fonts.sans },
  monsterHint: { color: FOLIO.muted, fontSize: 11, lineHeight: 16, marginTop: 3, fontFamily: fonts.sans },
  monsterHp: { color: FOLIO.warm, fontSize: 10, letterSpacing: 2 },

  itemsRow: { marginTop: spacing.md, gap: 8 },
  itemChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    backgroundColor: 'rgba(36,27,23,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(92,225,230,0.18)',
  },
  itemChipEmoji: { fontSize: 18 },
  itemChipText: { color: FOLIO.text, fontSize: 12, fontFamily: fonts.sans, flex: 1 },

  startButton: { marginTop: spacing.xl },

  gallery: { marginTop: spacing.xxl, marginBottom: spacing.xl },
  galleryTitle: {
    color: FOLIO.text,
    fontFamily: fonts.serif,
    fontSize: 24,
    lineHeight: 28,
    marginTop: spacing.xs,
  },
  galleryList: { marginTop: spacing.md, gap: 10 },
  captureCard: {
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.24)',
    backgroundColor: '#1C1512',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  captureTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  captureEmoji: { fontSize: 26, width: 34, textAlign: 'center' },
  captureMeta: { flex: 1 },
  captureName: { color: FOLIO.text, fontSize: 14, fontWeight: '700', fontFamily: fonts.sans },
  captureKind: { color: FOLIO.muted, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 },
  captureNitida: { color: FOLIO.cyan, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  captureBottom: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(245,241,234,0.08)',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  capturePoints: { color: FOLIO.warm, fontSize: 12, fontWeight: '700', fontFamily: fonts.sans },
  captureTime: { color: FOLIO.muted, fontSize: 11, fontFamily: fonts.sans },

  emptyCard: {
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(245,241,234,0.1)',
    backgroundColor: 'rgba(36,27,23,0.45)',
    alignItems: 'center',
    gap: 8,
  },
  emptyEmoji: { color: FOLIO.muted, fontSize: 24 },
  emptyText: { color: FOLIO.muted, fontSize: 12, textAlign: 'center', lineHeight: 18, fontFamily: fonts.sans },

  summaryHero: {
    marginTop: spacing.lg,
    paddingVertical: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.28)',
    backgroundColor: FOLIO.platform,
    alignItems: 'center',
  },
  summaryScore: { color: FOLIO.cyan, fontSize: 44, fontWeight: '800', fontFamily: fonts.sans, letterSpacing: 2 },
  summaryLabel: { color: FOLIO.muted, fontSize: 10, letterSpacing: 1.8, textTransform: 'uppercase', marginTop: 4 },
  summaryMeta: { color: FOLIO.text, fontSize: 12, marginTop: 12, fontFamily: fonts.sans },
  summaryNote: { color: FOLIO.muted, fontSize: 12, lineHeight: 18, marginTop: spacing.lg, fontFamily: fonts.sans },
})
