import { useMemo, useState } from 'react'
import { router } from 'expo-router'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native'
import { getProject, projects } from '@/entities/project/model/data'
import { Button, Chip, Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

const overlayColors = ['rgba(11,9,7,0)', 'rgba(11,9,7,0.9)'] as const

export default function ReviewScreen() {
  const { width } = useWindowDimensions()
  const [projectId, setProjectId] = useState(projects[0].id)
  const [selection, setSelection] = useState<Record<string, Record<string, boolean>>>(() =>
    Object.fromEntries(
      projects.map((project) => [
        project.id,
        Object.fromEntries(project.photos.map((photo) => [photo.id, photo.selected])),
      ]),
    ),
  )

  const project = getProject(projectId)
  const selected = useMemo(() => selection[project.id] ?? {}, [selection, project.id])
  const selectedCount = useMemo(() => Object.values(selected).filter(Boolean).length, [selected])
  const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2

  const togglePhoto = (photoId: string) => {
    setSelection((previous) => ({
      ...previous,
      [project.id]: {
        ...previous[project.id],
        [photoId]: !previous[project.id]?.[photoId],
      },
    }))
  }

  return (
    <Screen>
      <View style={styles.header}>
        <SectionLabel>Entrega editorial · vista estudio</SectionLabel>
        <Text style={styles.title}>Revisión de selección.</Text>
        <Text style={styles.subtitle}>
          Marca las fotos que pasan a la entrega del cliente. La selección se guarda por proyecto
          durante esta sesión.
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        style={styles.filtersWrap}
      >
        {projects.map((item) => (
          <Chip
            key={item.id}
            label={item.name}
            active={project.id === item.id}
            onPress={() => setProjectId(item.id)}
          />
        ))}
      </ScrollView>

      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryName}>{project.name}</Text>
          <Text style={styles.summaryClient}>{project.client}</Text>
        </View>
        <View style={styles.summaryCount}>
          <Text style={styles.summaryNumber}>{String(selectedCount).padStart(2, '0')}</Text>
          <Text style={styles.summaryLabel}>seleccionadas</Text>
        </View>
      </View>

      <View style={[styles.grid, { gap: spacing.md }]}>
        {project.photos.map((photo) => {
          const isSelected = Boolean(selected[photo.id])
          return (
            <Pressable
              key={photo.id}
              onPress={() => togglePhoto(photo.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={`${photo.title}, ${photo.rating} estrellas`}
              style={({ pressed }) => [
                styles.photoCard,
                { width: cardWidth },
                isSelected && styles.photoCardSelected,
                pressed && styles.pressed,
              ]}
            >
              <Image
                source={{ uri: photo.src }}
                style={[styles.photo, { height: cardWidth * 1.24 }]}
                contentFit="cover"
                transition={250}
                cachePolicy="memory-disk"
              />
              <LinearGradient
                colors={overlayColors}
                locations={[0.4, 1]}
                style={StyleSheet.absoluteFill}
              />
              <View style={[styles.check, isSelected && styles.checkActive]}>
                <Text style={styles.checkText}>{isSelected ? '✓' : ''}</Text>
              </View>
              <View style={styles.photoCaption}>
                <Text style={styles.photoTitle}>{photo.title}</Text>
                <Text style={styles.stars}>
                  {'★'.repeat(photo.rating)}
                  <Text style={styles.starsEmpty}>{'☆'.repeat(5 - photo.rating)}</Text>
                </Text>
              </View>
            </Pressable>
          )
        })}
      </View>

      <View style={styles.actions}>
        <Button
          label="Generar enlace de revisión"
          onPress={() =>
            Alert.alert(
              'Vista de cliente simulada',
              `${selectedCount} fotos de ${project.name} listas para compartir con ${project.client}.`,
            )
          }
        />
        <Button
          variant="secondary"
          label="Abrir ficha del proyecto"
          onPress={() => router.push({ pathname: '/project/[id]', params: { id: project.id } })}
        />
      </View>

      <Text style={styles.hint}>
        En el prototipo el enlace es simulado. En la web puedes abrir el portal editorial completo
        para probar cortes y la vista de cliente.
      </Text>
    </Screen>
  )
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.md },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 40, lineHeight: 43, marginTop: spacing.md },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: spacing.md },
  filtersWrap: { marginTop: spacing.xl },
  filters: { paddingRight: spacing.lg },
  summary: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: spacing.md, marginTop: spacing.xl, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line, paddingVertical: spacing.lg },
  summaryName: { color: colors.text, fontFamily: fonts.serif, fontSize: 24 },
  summaryClient: { color: colors.muted, fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase', marginTop: 3 },
  summaryCount: { alignItems: 'flex-end' },
  summaryNumber: { color: colors.accent2, fontFamily: fonts.serif, fontSize: 30 },
  summaryLabel: { color: colors.muted, fontSize: 8, letterSpacing: 1.2, textTransform: 'uppercase' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.lg },
  photoCard: { borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.panel },
  photoCardSelected: { borderColor: colors.accent },
  pressed: { opacity: 0.9 },
  photo: { width: '100%' },
  check: { position: 'absolute', top: spacing.sm, right: spacing.sm, width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  checkActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  checkText: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  photoCaption: { position: 'absolute', left: spacing.sm, right: spacing.sm, bottom: spacing.sm },
  photoTitle: { color: colors.text, fontSize: 11, fontWeight: '600' },
  stars: { color: colors.accent, fontSize: 10, letterSpacing: 1, marginTop: 2 },
  starsEmpty: { color: 'rgba(255,255,255,0.25)' },
  actions: { gap: spacing.sm, marginTop: spacing.xl },
  hint: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: spacing.lg },
})
