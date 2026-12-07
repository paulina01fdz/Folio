/* eslint-disable react-hooks/refs, react-hooks/purity, react-hooks/set-state-in-effect --
   Este es un game loop: muta el estado del mundo por refs a ~30 fps y fuerza el render con un tick.
   La regla de refs está pensada para UI declarativa, no para bucles de juego. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PanResponder, Pressable, StyleSheet, Text, View } from 'react-native'
import { CHASE, type Photographer, type Species } from '@/entities/game/model'
import { colors, fonts, radius, spacing } from '@/shared/theme'

interface Vec {
  x: number
  y: number
}

interface GameState {
  ready: boolean
  avatar: { x: number; y: number; faceX: number; faceY: number }
  monster: { x: number; y: number; wander: number; startledUntil: number }
  input: Vec
  lastShotAt: number
}

interface ChaseArenaProps {
  species: Species
  photographer: Photographer
  disabled: boolean
  onShoot: () => void
  onCapture: (distance: number, maxRange: number) => void
}

const AVATAR_SIZE = 44
const JOY_SIZE = 116
const JOY_KNOB = 48
const JOY_RADIUS = JOY_SIZE / 2 - JOY_KNOB / 2

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function createState(width: number, height: number): GameState {
  return {
    ready: true,
    avatar: { x: width * 0.28, y: height * 0.58, faceX: 1, faceY: 0 },
    monster: { x: width * 0.74, y: height * 0.4, wander: Math.random() * Math.PI * 2, startledUntil: 0 },
    input: { x: 0, y: 0 },
    lastShotAt: 0,
  }
}

function updateGame(
  game: GameState,
  species: Species,
  photographer: Photographer,
  width: number,
  height: number,
  dt: number,
  now: number,
) {
  if (!game.ready) return
  const margin = CHASE.entityMargin

  // Avatar
  const input = game.input
  const magnitude = Math.hypot(input.x, input.y)
  if (magnitude > 0.08) {
    const nx = input.x / magnitude
    const ny = input.y / magnitude
    const strength = Math.min(1, magnitude)
    const speed = CHASE.baseSpeed * photographer.speedMultiplier
    game.avatar.x = clamp(game.avatar.x + nx * speed * strength * dt, margin, width - margin)
    game.avatar.y = clamp(game.avatar.y + ny * speed * strength * dt, margin, height - margin)
    game.avatar.faceX = nx
    game.avatar.faceY = ny
  }

  // Monstruo
  const dx = game.monster.x - game.avatar.x
  const dy = game.monster.y - game.avatar.y
  const distance = Math.hypot(dx, dy) || 1
  const startled = now < game.monster.startledUntil

  let tx = 0
  let ty = 0
  let speed = 0

  if (startled || distance < species.alertRadius) {
    tx = dx / distance
    ty = dy / distance
    speed = CHASE.baseSpeed * species.fleeSpeed * (startled ? 1.5 : 1)
  } else {
    game.monster.wander += (Math.random() - 0.5) * 2.4 * dt
    tx = Math.cos(game.monster.wander)
    ty = Math.sin(game.monster.wander)
    speed = species.wanderSpeed
  }

  let nextX = game.monster.x + tx * speed * dt
  let nextY = game.monster.y + ty * speed * dt

  if (nextX < margin || nextX > width - margin) {
    nextX = clamp(nextX, margin, width - margin)
    game.monster.wander = Math.PI - game.monster.wander
    tx = 0
  }
  if (nextY < margin || nextY > height - margin) {
    nextY = clamp(nextY, margin, height - margin)
    game.monster.wander = -game.monster.wander
    ty = 0
  }

  game.monster.x = nextX
  game.monster.y = nextY
}

export function ChaseArena({ species, photographer, disabled, onShoot, onCapture }: ChaseArenaProps) {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [, setTick] = useState(0)
  const [missFlash, setMissFlash] = useState(false)
  const missTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const gameRef = useRef<GameState>({
    ready: false,
    avatar: { x: 0, y: 0, faceX: 1, faceY: 0 },
    monster: { x: 0, y: 0, wander: 0, startledUntil: 0 },
    input: { x: 0, y: 0 },
    lastShotAt: 0,
  })

  const sizeRef = useRef(size)
  sizeRef.current = size
  const speciesRef = useRef(species)
  speciesRef.current = species
  const photographerRef = useRef(photographer)
  photographerRef.current = photographer
  const disabledRef = useRef(disabled)
  disabledRef.current = disabled

  // Inicializa la partida cuando la arena ya tiene tamaño.
  useEffect(() => {
    if (!size.width || !size.height) return
    gameRef.current = createState(size.width, size.height)
    setTick((value) => value + 1)
  }, [size.width, size.height])

  // Bucle del juego (~30 fps de render).
  useEffect(() => {
    if (!size.width || !size.height) return
    let last = Date.now()
    const id = setInterval(() => {
      if (disabledRef.current) return
      const now = Date.now()
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      updateGame(
        gameRef.current,
        speciesRef.current,
        photographerRef.current,
        sizeRef.current.width,
        sizeRef.current.height,
        dt,
        now,
      )
      setTick((value) => value + 1)
    }, 33)
    return () => clearInterval(id)
  }, [size.width, size.height])

  useEffect(() => {
    return () => {
      if (missTimer.current) clearTimeout(missTimer.current)
    }
  }, [])

  const setInput = useCallback((value: Vec) => {
    gameRef.current.input = value
  }, [])

  const attemptShoot = useCallback(() => {
    if (disabledRef.current) return
    const game = gameRef.current
    if (!game.ready) return

    const now = Date.now()
    if (now - game.lastShotAt < CHASE.cooldownMs) return
    game.lastShotAt = now
    onShoot()

    const currentPhotographer = photographerRef.current
    const maxRange = CHASE.captureRange * currentPhotographer.rangeMultiplier
    const halfCone = (CHASE.captureCone * currentPhotographer.coneMultiplier * Math.PI) / 360

    const dx = game.monster.x - game.avatar.x
    const dy = game.monster.y - game.avatar.y
    const distance = Math.hypot(dx, dy)
    const dot = distance > 0 ? (game.avatar.faceX * dx + game.avatar.faceY * dy) / distance : 1
    const angle = Math.acos(clamp(dot, -1, 1))

    if (distance <= maxRange && angle <= halfCone) {
      onCapture(distance, maxRange)
    } else {
      game.monster.startledUntil = now + CHASE.startleMs
      setMissFlash(true)
      if (missTimer.current) clearTimeout(missTimer.current)
      missTimer.current = setTimeout(() => setMissFlash(false), 620)
    }
  }, [onShoot, onCapture])

  const game = gameRef.current
  const maxRange = CHASE.captureRange * photographer.rangeMultiplier
  const halfCone = (CHASE.captureCone * photographer.coneMultiplier * Math.PI) / 360

  const dx = game.monster.x - game.avatar.x
  const dy = game.monster.y - game.avatar.y
  const distance = Math.hypot(dx, dy)
  const dot = distance > 0 ? (game.avatar.faceX * dx + game.avatar.faceY * dy) / distance : 1
  const angle = Math.acos(clamp(dot, -1, 1))
  const inRange = distance <= maxRange
  const aim = inRange && angle <= halfCone
  const startled = Date.now() < game.monster.startledUntil

  return (
    <View style={styles.arena} onLayout={(event) => setSize(event.nativeEvent.layout)}>
      {[25, 50, 75].map((position) => (
        <View key={`v${position}`} style={[styles.gridLine, styles.gridVertical, { left: `${position}%` }]} />
      ))}
      {[25, 50, 75].map((position) => (
        <View key={`h${position}`} style={[styles.gridLine, styles.gridHorizontal, { top: `${position}%` }]} />
      ))}

      {game.ready ? (
        <>
          <View
            style={[
              styles.rangeCircle,
              {
                left: game.avatar.x - maxRange,
                top: game.avatar.y - maxRange,
                width: maxRange * 2,
                height: maxRange * 2,
                borderRadius: maxRange,
                borderColor: aim ? 'rgba(200,155,109,0.55)' : 'rgba(245,241,234,0.12)',
              },
            ]}
          />

          <View
            style={[
              styles.monster,
              {
                left: game.monster.x - species.size / 2,
                top: game.monster.y - species.size / 2,
                width: species.size,
                height: species.size,
              },
            ]}
          >
            <View
              style={[
                styles.monsterGlow,
                {
                  width: species.size * 1.4,
                  height: species.size * 1.4,
                  borderRadius: species.size,
                  marginLeft: -species.size * 0.2,
                  marginTop: -species.size * 0.2,
                  backgroundColor: species.palette[0],
                },
              ]}
            />
            <Text style={{ fontSize: species.size, lineHeight: species.size * 1.1 }}>{species.emoji}</Text>
            {startled ? <Text style={styles.startleMark}>!</Text> : null}
          </View>

          <View
            style={[
              styles.avatar,
              {
                left: game.avatar.x - AVATAR_SIZE / 2,
                top: game.avatar.y - AVATAR_SIZE / 2,
                borderColor: photographer.accent,
              },
            ]}
          >
            <Text style={[styles.avatarGlyph, { color: photographer.accent }]}>{photographer.glyph}</Text>
            <Text style={styles.avatarCam}>📷</Text>
            <View
              style={[
                styles.avatarNose,
                {
                  left: AVATAR_SIZE / 2 - 3 + game.avatar.faceX * 17,
                  top: AVATAR_SIZE / 2 - 3 + game.avatar.faceY * 17,
                },
              ]}
            />
          </View>

          <View style={styles.aimWrap} pointerEvents="none">
            <View style={[styles.aimPill, aim && styles.aimPillOn]}>
              <Text style={[styles.aimText, aim && styles.aimTextOn]}>
                {aim ? 'ENCUADRE · DISPARA' : inRange ? 'GIRA HACIA LA ESPECIE' : 'ACÉRCATE'}
              </Text>
            </View>
          </View>

          {missFlash ? (
            <View style={styles.missFlash} pointerEvents="none">
              <Text style={styles.missText}>FUERA DE ENCUADRE</Text>
            </View>
          ) : null}
        </>
      ) : null}

      <Joystick onChange={setInput} disabled={disabled} />

      <Pressable
        onPress={attemptShoot}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Disparar obturador"
        style={({ pressed }) => [
          styles.shutter,
          aim && styles.shutterOn,
          pressed && styles.shutterPressed,
          disabled && styles.shutterDisabled,
        ]}
      >
        <View style={styles.shutterInner} />
        <Text style={styles.shutterLabel}>DISPARAR</Text>
      </Pressable>
    </View>
  )
}

function Joystick({ onChange, disabled }: { onChange: (value: Vec) => void; disabled: boolean }) {
  const [knob, setKnob] = useState<Vec>({ x: 0, y: 0 })
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (event) => {
          move(event.nativeEvent.locationX, event.nativeEvent.locationY)
        },
        onPanResponderMove: (event) => {
          move(event.nativeEvent.locationX, event.nativeEvent.locationY)
        },
        onPanResponderRelease: () => {
          setKnob({ x: 0, y: 0 })
          onChangeRef.current({ x: 0, y: 0 })
        },
        onPanResponderTerminate: () => {
          setKnob({ x: 0, y: 0 })
          onChangeRef.current({ x: 0, y: 0 })
        },
        onPanResponderTerminationRequest: () => false,
      }),
    [],
  )

  const move = (locationX: number, locationY: number) => {
    const center = JOY_SIZE / 2
    let dx = locationX - center
    let dy = locationY - center
    const length = Math.hypot(dx, dy)
    if (length > JOY_RADIUS) {
      dx = (dx / length) * JOY_RADIUS
      dy = (dy / length) * JOY_RADIUS
    }
    setKnob({ x: dx, y: dy })
    onChangeRef.current({ x: dx / JOY_RADIUS, y: dy / JOY_RADIUS })
  }

  return (
    <View
      style={[styles.joystick, disabled && styles.joystickDisabled]}
      pointerEvents={disabled ? 'none' : 'auto'}
      {...responder.panHandlers}
    >
      <View
        pointerEvents="none"
        style={[styles.joystickKnob, { transform: [{ translateX: knob.x }, { translateY: knob.y }] }]}
      />
      <Text pointerEvents="none" style={styles.joystickLabel}>
        MOVER
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  arena: {
    flex: 1,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: '#0a0c0a',
    overflow: 'hidden',
  },
  gridLine: { position: 'absolute', backgroundColor: 'rgba(232,216,195,0.05)' },
  gridVertical: { top: 0, bottom: 0, width: 1 },
  gridHorizontal: { left: 0, right: 0, height: 1 },

  rangeCircle: { position: 'absolute', borderWidth: 1, borderStyle: 'dashed' },
  monster: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  monsterGlow: { position: 'absolute', opacity: 0.14 },
  startleMark: {
    position: 'absolute',
    top: -18,
    color: colors.danger,
    fontSize: 18,
    fontWeight: '700',
  },

  avatar: {
    position: 'absolute',
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 1.5,
    backgroundColor: 'rgba(33,28,24,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarGlyph: { fontSize: 18 },
  avatarCam: { position: 'absolute', right: -6, bottom: -5, fontSize: 13 },
  avatarNose: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },

  aimWrap: { position: 'absolute', top: spacing.sm, left: 0, right: 0, alignItems: 'center' },
  aimPill: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(11,9,7,0.6)',
  },
  aimPillOn: { borderColor: colors.accent, backgroundColor: 'rgba(200,155,109,0.16)' },
  aimText: { color: colors.muted, fontSize: 8, letterSpacing: 1.3 },
  aimTextOn: { color: colors.accent },

  missFlash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(212,93,79,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  missText: { color: colors.danger, fontSize: 12, letterSpacing: 2, fontWeight: '700' },

  joystick: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    width: JOY_SIZE,
    height: JOY_SIZE,
    borderRadius: JOY_SIZE / 2,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(33,28,24,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joystickDisabled: { opacity: 0.5 },
  joystickKnob: {
    width: JOY_KNOB,
    height: JOY_KNOB,
    borderRadius: JOY_KNOB / 2,
    borderWidth: 1,
    borderColor: colors.accent,
    backgroundColor: colors.panel2,
  },
  joystickLabel: {
    position: 'absolute',
    bottom: 6,
    color: 'rgba(245,241,234,0.4)',
    fontSize: 7,
    letterSpacing: 1.2,
  },

  shutter: {
    position: 'absolute',
    bottom: 28,
    right: 22,
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: colors.accent,
    backgroundColor: 'rgba(33,28,24,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterOn: { borderColor: colors.accent2, backgroundColor: 'rgba(200,155,109,0.22)' },
  shutterPressed: { opacity: 0.72, transform: [{ scale: 0.96 }] },
  shutterDisabled: { opacity: 0.4 },
  shutterInner: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.accent },
  shutterLabel: {
    position: 'absolute',
    bottom: -14,
    color: colors.muted,
    fontSize: 7,
    letterSpacing: 1.2,
    fontFamily: fonts.sans,
  },
})
