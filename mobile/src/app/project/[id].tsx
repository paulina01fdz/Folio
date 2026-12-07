import { router, useLocalSearchParams } from 'expo-router'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { getProject } from '@/entities/project/model/data'
import { Button, Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

const overlayColors = ['rgba(11,9,7,0.05)', 'rgba(11,9,7,0.92)'] as const
const lightLabels = { key: 'Key light', fill: 'Fill light', rim: 'Rim light' } as const

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>()
  const project = getProject(Array.isArray(id) ? id[0] : id)

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back} accessibilityRole="button">
        <Text style={styles.backText}>← Volver a proyectos</Text>
      </Pressable>

      <View style={styles.coverCard}>
        <Image
          source={{ uri: project.cover }}
          style={styles.cover}
          contentFit="cover"
          transition={300}
          cachePolicy="memory-disk"
        />
        <LinearGradient colors={overlayColors} locations={[0.2, 1]} style={StyleSheet.absoluteFill} />
        <View style={styles.coverCaption}>
          <Text style={styles.client}>{project.client}</Text>
          <Text style={styles.title}>{project.name}</Text>
          <Text style={styles.selection}>{project.selection} seleccionadas</Text>
        </View>
      </View>

      <Text style={styles.concept}>{project.concept}</Text>

      <View style={styles.paletteRow}>
        <SectionLabel>Paleta del set</SectionLabel>
        <View style={styles.palette}>
          {project.palette.map((color) => (
            <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
          ))}
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <SectionLabel>Esquema de iluminación</SectionLabel>
        <Text style={styles.sectionCount}>{project.lights.length} luces</Text>
      </View>

      <View style={styles.lights}>
        {project.lights.map((light) => (
          <View key={light.id} style={styles.lightCard}>
            <View style={[styles.lightSwatch, { backgroundColor: light.color }]} />
            <View style={styles.lightCopy}>
              <Text style={styles.lightName}>{lightLabels[light.type]}</Text>
              <Text style={styles.lightMeta}>
                {light.intensity.toFixed(1)}× · {light.temperature}K · {light.angle}°
              </Text>
              <Text style={styles.lightPosition}>
                x {light.x} · y {light.y} · z {light.z}
              </Text>
            </View>
            <View style={[styles.lightStatus, light.enabled ? styles.statusOn : styles.statusOff]}>
              <Text style={styles.statusText}>{light.enabled ? 'ON' : 'OFF'}</Text>
            </View>
          </View>
        ))}
      </View>

      <SectionLabel style={styles.scheduleLabel}>Plan de sesión</SectionLabel>
      <View style={styles.schedule}>
        {project.schedule.map((block) => (
          <View key={block.id} style={styles.scheduleRow}>
            <Text style={styles.scheduleTime}>
              {block.start} — {block.end}
            </Text>
            <View style={styles.scheduleCopy}>
              <Text style={styles.scheduleTitle}>{block.label}</Text>
              <Text style={styles.scheduleLocation}>{block.location}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Button label="Abrir revisión de entrega" onPress={() => router.push('/review')} />
        <Button
          variant="secondary"
          label="Volver al portafolio"
          onPress={() => router.push('/')}
        />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start', marginTop: spacing.md, paddingVertical: spacing.sm },
  backText: { color: colors.muted, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' },
  coverCard: { marginTop: spacing.md, height: 380, borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.panel },
  cover: { width: '100%', height: '100%' },
  coverCaption: { position: 'absolute', left: spacing.xl, right: spacing.xl, bottom: spacing.xl },
  client: { color: colors.accent2, fontSize: 9, letterSpacing: 1.6, textTransform: 'uppercase' },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 38, lineHeight: 41, marginTop: spacing.sm },
  selection: { color: 'rgba(245,241,234,0.68)', fontSize: 11, marginTop: spacing.sm },
  concept: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: spacing.xl },
  paletteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.xl },
  palette: { flexDirection: 'row', gap: 6 },
  swatch: { width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xxl },
  sectionCount: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase' },
  lights: { marginTop: spacing.md, gap: spacing.sm },
  lightCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.md },
  lightSwatch: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)' },
  lightCopy: { flex: 1 },
  lightName: { color: colors.text, fontFamily: fonts.serif, fontSize: 17 },
  lightMeta: { color: colors.muted, fontSize: 10, marginTop: 2 },
  lightPosition: { color: 'rgba(184,171,157,0.7)', fontSize: 9, marginTop: 2 },
  lightStatus: { borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 4 },
  statusOn: { backgroundColor: 'rgba(127,176,122,0.18)' },
  statusOff: { backgroundColor: 'rgba(212,93,79,0.18)' },
  statusText: { color: colors.text, fontSize: 8, letterSpacing: 1 },
  scheduleLabel: { marginTop: spacing.xxl },
  schedule: { marginTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.line },
  scheduleRow: { flexDirection: 'row', gap: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.line, paddingVertical: spacing.md },
  scheduleTime: { color: colors.accent, fontSize: 10, width: 92, paddingTop: 2 },
  scheduleCopy: { flex: 1 },
  scheduleTitle: { color: colors.text, fontSize: 13 },
  scheduleLocation: { color: colors.muted, fontSize: 10, marginTop: 2 },
  actions: { gap: spacing.sm, marginTop: spacing.xxl },
})
