import { router } from 'expo-router'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { projects } from '@/entities/project/model/data'
import { Screen, SectionLabel } from '@/shared/ui'
import { colors, fonts, radius, spacing } from '@/shared/theme'

const overlayColors = ['rgba(11,9,7,0.05)', 'rgba(11,9,7,0.92)'] as const

export default function ProjectsScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <SectionLabel>Preproducción · 3D</SectionLabel>
        <Text style={styles.title}>Proyectos en marcha.</Text>
        <Text style={styles.subtitle}>
          Sets activos, esquemas de luz y entregas. Abre un proyecto para revisar el plan de sesión
          desde el móvil.
        </Text>
      </View>

      <View style={styles.list}>
        {projects.map((project, index) => (
          <Pressable
            key={project.id}
            onPress={() => router.push({ pathname: '/project/[id]', params: { id: project.id } })}
            accessibilityRole="button"
            accessibilityLabel={`Abrir proyecto ${project.name}`}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <Image
              source={{ uri: project.cover }}
              style={styles.image}
              contentFit="cover"
              transition={300}
              cachePolicy="memory-disk"
            />
            <LinearGradient colors={overlayColors} locations={[0.15, 1]} style={StyleSheet.absoluteFill} />

            <View style={styles.indexBadge}>
              <Text style={styles.indexText}>{String(index + 1).padStart(2, '0')}</Text>
            </View>

            <View style={styles.cardBody}>
              <Text style={styles.client}>{project.client}</Text>
              <Text style={styles.name}>{project.name}</Text>
              <Text style={styles.selection}>{project.selection} seleccionadas</Text>

              <View style={styles.bottomRow}>
                <View style={styles.palette}>
                  {project.palette.map((color) => (
                    <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
                  ))}
                </View>
                <Text style={styles.open}>Abrir set →</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.note}>
        <SectionLabel>Tip de campo</SectionLabel>
        <Text style={styles.noteText}>
          Los esquemas de luz del simulador web se sincronizan con los proyectos. En el móvil puedes
          consultarlos antes de montar el set.
        </Text>
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.md },
  title: { color: colors.text, fontFamily: fonts.serif, fontSize: 42, lineHeight: 44, marginTop: spacing.md },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: spacing.md, maxWidth: 520 },
  list: { marginTop: spacing.xxl, gap: spacing.lg },
  card: { height: 330, borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.panel },
  pressed: { opacity: 0.92 },
  image: { width: '100%', height: '100%' },
  indexBadge: { position: 'absolute', top: spacing.lg, right: spacing.lg, borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)', borderRadius: radius.full, backgroundColor: 'rgba(0,0,0,0.32)', paddingHorizontal: spacing.md, paddingVertical: 6 },
  indexText: { color: 'rgba(255,255,255,0.8)', fontSize: 9, letterSpacing: 1.4 },
  cardBody: { position: 'absolute', left: spacing.xl, right: spacing.xl, bottom: spacing.xl },
  client: { color: colors.accent2, fontSize: 9, letterSpacing: 1.8, textTransform: 'uppercase' },
  name: { color: colors.text, fontFamily: fonts.serif, fontSize: 32, lineHeight: 36, marginTop: spacing.sm },
  selection: { color: 'rgba(245,241,234,0.62)', fontSize: 11, marginTop: spacing.sm },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.lg },
  palette: { flexDirection: 'row', gap: 5 },
  swatch: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)' },
  open: { color: colors.accent, fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase' },
  note: { marginTop: spacing.xxxl, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: spacing.xl },
  noteText: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: spacing.sm },
})
