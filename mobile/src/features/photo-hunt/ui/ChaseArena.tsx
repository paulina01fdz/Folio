/* eslint-disable react-hooks/refs -- Bucle de juego: muta estado por refs + Animated y evita setState por frame. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native'
import {
  FOLIO,
  GAME,
  LEVEL,
  MONSTERS,
  type CaptureCard,
  type ItemDef,
  type MonsterDef,
  type MonsterSpawn,
} from '@/entities/game/model'
import { evaluateFlash, formatScore, hearts, makeCaptureCard } from '../lib/scoring'
import { fonts, radius, spacing } from '@/shared/theme'
import type { RunResult } from '../model/usePhotoHunt'

interface Props {
  onFinish: (result: RunResult) => void
}

interface InputState {
  left: boolean
  right: boolean
}

interface MonsterRuntime {
  def: MonsterDef
  spawn: MonsterSpawn
  x: number
  y: number
  vx: number
  dir: -1 | 1
  hp: number
  alive: boolean
  fleeingUntil: number
}

interface ItemRuntime {
  def: ItemDef
  alive: boolean
}

interface Wave {
  id: number
  x: number
  y: number
  vx: number
  alive: boolean
}

interface GameState {
  t: number
  player: { x: number; y: number; vx: number; vy: number; onGround: boolean; facing: -1 | 1 }
  monsters: MonsterRuntime[]
  items: ItemRuntime[]
  waves: Wave[]
  cameraX: number
  score: number
  lives: number
  shots: number
  monstersDefeated: number
  captures: CaptureCard[]
  flashCooldownUntil: number
  flashUntil: number
  invulnUntil: number
  recoilUntil: number
  flashBoosts: number
  lastWaveAt: number
  nextWaveId: number
  over: boolean
}

interface Hud {
  score: number
  lives: number
  monstersLeft: number
  flashReady: boolean
  flashBoosts: number
  status: string
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v))
}

function intersects(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number,
): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by
}

function makeGame(): GameState {
  return {
    t: 0,
    player: { x: 60, y: LEVEL.groundY - GAME.playerH, vx: 0, vy: 0, onGround: true, facing: 1 },
    monsters: LEVEL.monsters.map((spawn) => {
      const def = MONSTERS[spawn.defId]
      return {
        def,
        spawn,
        x: spawn.x,
        y: spawn.y,
        vx: def.speed * (Math.random() > 0.5 ? 1 : -1),
        dir: 1,
        hp: def.hp,
        alive: true,
        fleeingUntil: 0,
      }
    }),
    items: LEVEL.items.map((def) => ({ def, alive: true })),
    waves: [],
    cameraX: 0,
    score: 0,
    lives: 3,
    shots: 0,
    monstersDefeated: 0,
    captures: [],
    flashCooldownUntil: 0,
    flashUntil: 0,
    invulnUntil: 0,
    recoilUntil: 0,
    flashBoosts: 0,
    lastWaveAt: 0,
    nextWaveId: 1,
    over: false,
  }
}

function groundTopAt(x: number, w: number, prevBottom: number, nextBottom: number): number | null {
  // Return the top Y of a platform the entity is landing on, or null.
  let best: number | null = null
  for (const p of LEVEL.platforms) {
    if (x + w <= p.x + 2 || x >= p.x + p.w - 2) continue
    // was above platform top and now crossing it
    if (prevBottom <= p.y + 6 && nextBottom >= p.y) {
      if (best === null || p.y < best) best = p.y
    }
  }
  return best
}

export function ChaseArena({ onFinish }: Props) {
  const gameRef = useRef<GameState>(makeGame())
  const inputRef = useRef<InputState>({ left: false, right: false })
  const rafRef = useRef<number | null>(null)
  const lastRef = useRef<number>(0)
  const finishedRef = useRef(false)
  const onFinishRef = useRef(onFinish)
  onFinishRef.current = onFinish
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Animated positions (no per-frame setState).
  const playerX = useRef(new Animated.Value(60)).current
  const playerY = useRef(new Animated.Value(LEVEL.groundY - GAME.playerH)).current
  const cameraX = useRef(new Animated.Value(0)).current
  const flashOpacity = useRef(new Animated.Value(0)).current
  const recoilX = useRef(new Animated.Value(0)).current

  // Per-monster/item animated values (stable, indexed to initial arrays).
  const monsterPos = useRef(
    LEVEL.monsters.map((m) => ({
      x: new Animated.Value(m.x),
      y: new Animated.Value(m.y),
      opacity: new Animated.Value(1),
    })),
  ).current
  const itemPos = useRef(
    LEVEL.items.map((it) => ({
      x: new Animated.Value(it.x),
      y: new Animated.Value(it.y),
      opacity: new Animated.Value(1),
    })),
  ).current
  const wavePos = useRef(
    Array.from({ length: 6 }, () => ({
      x: new Animated.Value(-999),
      y: new Animated.Value(-999),
      opacity: new Animated.Value(0),
    })),
  ).current

  const [hud, setHud] = useState<Hud>({
    score: 0,
    lives: 3,
    monstersLeft: LEVEL.monsters.length,
    flashReady: true,
    flashBoosts: 0,
    status: 'Persigue y dispara con el flash.',
  })
  const [flashOn, setFlashOn] = useState(false)
  const [playerBlink, setPlayerBlink] = useState(false)
  const [facing, setFacing] = useState<-1 | 1>(1)
  const [banner, setBanner] = useState<string | null>(null)

  const blinkTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const bannerTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastHudReadyRef = useRef(true)

  const syncHud = useCallback((g: GameState, status?: string) => {
    setHud({
      score: g.score,
      lives: g.lives,
      monstersLeft: g.monsters.filter((m) => m.alive).length,
      flashReady: g.t >= g.flashCooldownUntil,
      flashBoosts: g.flashBoosts,
      status: status ?? 'Persigue y dispara con el flash.',
    })
  }, [])

  const showBanner = useCallback((text: string) => {
    setBanner(text)
    if (bannerTimer.current) clearTimeout(bannerTimer.current)
    bannerTimer.current = setTimeout(() => setBanner(null), 900)
  }, [])

  const finishGame = useCallback((reason: 'cleared' | 'lives') => {
    if (finishedRef.current) return
    finishedRef.current = true
    const g = gameRef.current
    g.over = true
    onFinishRef.current({
      score: g.score,
      captures: g.captures,
      monstersDefeated: g.monstersDefeated,
      shots: g.shots,
      reason,
    })
  }, [])

  const triggerDamage = useCallback(
    (g: GameState) => {
      if (g.t < g.invulnUntil || g.over) return
      g.lives -= 1
      g.invulnUntil = g.t + GAME.invulnMs
      setPlayerBlink(true)
      if (blinkTimer.current) clearTimeout(blinkTimer.current)
      blinkTimer.current = setTimeout(() => setPlayerBlink(false), GAME.invulnMs)
      syncHud(g, g.lives <= 0 ? 'Sin vidas...' : '¡Te golpearon! Recupera posición.')
      if (g.lives <= 0) {
        if (endTimerRef.current) clearTimeout(endTimerRef.current)
        endTimerRef.current = setTimeout(() => finishGame('lives'), 450)
      }
    },
    [finishGame, syncHud],
  )

  const doJump = useCallback(() => {
    const g = gameRef.current
    if (g.over) return
    if (g.player.onGround) {
      g.player.vy = GAME.jumpVel
      g.player.onGround = false
    }
  }, [])

  const doFlash = useCallback(() => {
    const g = gameRef.current
    if (g.over) return
    if (g.t < g.flashCooldownUntil) return

    g.shots += 1
    g.flashCooldownUntil = g.t + GAME.flashCooldownMs
    g.flashUntil = g.t + GAME.flashDurationMs
    g.recoilUntil = g.t + 120
    setFlashOn(true)
    flashOpacity.setValue(1)
    Animated.timing(flashOpacity, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => {
      setFlashOn(false)
    })

    // recoil
    const recoilDir = -g.player.facing
    recoilX.setValue(recoilDir * 6)
    Animated.timing(recoilX, { toValue: 0, duration: 120, useNativeDriver: true }).start()

    const range = GAME.flashRange + g.flashBoosts * GAME.flashRangeBoost
    const coneHalf = (GAME.flashConeHalfDeg * Math.PI) / 180
    const px = g.player.x + GAME.playerW / 2
    const py = g.player.y + GAME.playerH / 2
    let anyHit = false

    for (let i = 0; i < g.monsters.length; i++) {
      const m = g.monsters[i]
      if (!m.alive) continue
      const mx = m.x + m.def.width / 2
      const my = m.y + m.def.height / 2
      const dx = mx - px
      const dy = my - py
      const dist = Math.hypot(dx, dy)
      if (dist > range || dist < 1) continue
      // in front?
      if (Math.sign(dx) !== g.player.facing && Math.abs(dx) > 8) continue
      const angle = Math.abs(Math.atan2(dy, Math.abs(dx)))
      if (angle > coneHalf) continue

      anyHit = true
      const willDefeat = m.hp - 1 <= 0
      const res = evaluateFlash(dist, range, m.def, willDefeat)
      m.hp -= 1
      m.fleeingUntil = g.t + 500
      // knockback
      m.x = clamp(m.x + g.player.facing * 22, 0, LEVEL.length - m.def.width)

      if (willDefeat) {
        m.alive = false
        g.monstersDefeated += 1
        g.score += res.points
        const card = makeCaptureCard(m.def, res.nitida, res.points)
        g.captures.push(card)
        monsterPos[i].opacity.setValue(0)
        showBanner(res.nitida ? '¡NÍTIDA! +' + res.points : `Capturado +${res.points}`)
      } else {
        g.score += res.points
        showBanner(`Impacto +${res.points}`)
      }
    }

    if (!anyHit) {
      syncHud(g, 'Flash fallido: reposiciónate.')
    } else {
      syncHud(g)
    }

    // win condition: all monsters defeated
    if (g.monsters.every((m) => !m.alive)) {
      syncHud(g, '¡Tramo despejado!')
      if (endTimerRef.current) clearTimeout(endTimerRef.current)
      endTimerRef.current = setTimeout(() => finishGame('cleared'), 700)
    } else {
      syncHud(g, anyHit ? undefined : 'Flash fallido: reposiciónate.')
    }
  }, [finishGame, flashOpacity, monsterPos, recoilX, showBanner, syncHud])

  // main loop
  useEffect(() => {
    const loop = (now: number) => {
      const g = gameRef.current
      if (g.over) return
      if (!lastRef.current) lastRef.current = now
      const dt = Math.min(0.05, (now - lastRef.current) / 1000)
      lastRef.current = now
      g.t += dt * 1000

      const input = inputRef.current
      // horizontal
      let vx = 0
      if (input.left) vx -= GAME.moveSpeed
      if (input.right) vx += GAME.moveSpeed
      g.player.vx = vx
      if (vx !== 0) {
        const dir = vx > 0 ? 1 : -1
        if (dir !== g.player.facing) {
          g.player.facing = dir
          setFacing(dir)
        }
      }

      // gravity
      g.player.vy = Math.min(GAME.maxFall, g.player.vy + GAME.gravity * dt)
      const prevBottom = g.player.y + GAME.playerH
      let nextX = clamp(g.player.x + g.player.vx * dt, 0, LEVEL.length - GAME.playerW)
      let nextY = g.player.y + g.player.vy * dt
      let nextBottom = nextY + GAME.playerH
      let onGround = false

      const landY = groundTopAt(nextX, GAME.playerW, prevBottom, nextBottom)
      if (landY !== null && g.player.vy >= 0) {
        nextY = landY - GAME.playerH
        g.player.vy = 0
        onGround = true
      }

      // ceiling/floor clamp
      if (nextY > GAME.worldHeight) {
        nextY = LEVEL.groundY - GAME.playerH
        g.player.vy = 0
        onGround = true
      }

      g.player.x = nextX
      g.player.y = nextY
      g.player.onGround = onGround

      // monsters
      for (let i = 0; i < g.monsters.length; i++) {
        const m = g.monsters[i]
        if (!m.alive) continue

        if (m.def.kind === 'jefe') {
          // boss patrol + occasional wave
          const leftBound = m.spawn.x - m.spawn.patrol
          const rightBound = m.spawn.x + m.spawn.patrol
          m.x += (m.vx > 0 ? 1 : -1) * m.def.speed * dt
          if (m.x < leftBound) { m.x = leftBound; m.vx = Math.abs(m.vx) }
          if (m.x > rightBound) { m.x = rightBound; m.vx = -Math.abs(m.vx) }
          m.dir = m.vx > 0 ? 1 : -1

          if (g.t - g.lastWaveAt > 1800) {
            g.lastWaveAt = g.t
            // spawn dark wave toward player
            const dir = g.player.x < m.x ? -1 : 1
            const slot = g.waves.find((w) => !w.alive)
            const wave: Wave = {
              id: g.nextWaveId++,
              x: m.x + (dir === 1 ? m.def.width : -18),
              y: m.y + m.def.height - 18,
              vx: dir * 210,
              alive: true,
            }
            if (slot) {
              Object.assign(slot, wave)
            } else if (g.waves.length < 6) {
              g.waves.push(wave)
            } else {
              g.waves[0] = wave
            }
          }
        } else if (m.def.kind === 'sombra') {
          // agile: runs away from player when close, else patrol
          const dx = (g.player.x + GAME.playerW / 2) - (m.x + m.def.width / 2)
          const dist = Math.abs(dx)
          const near = dist < 180
          const fleeing = near || g.t < m.fleeingUntil
          let dir: -1 | 1
          if (fleeing) {
            dir = dx >= 0 ? -1 : 1
            m.x += dir * m.def.speed * 1.25 * dt
          } else {
            const leftBound = m.spawn.x - m.spawn.patrol
            const rightBound = m.spawn.x + m.spawn.patrol
            m.x += (m.vx > 0 ? 1 : -1) * m.def.speed * 0.7 * dt
            if (m.x < leftBound) { m.x = leftBound; m.vx = Math.abs(m.vx) }
            if (m.x > rightBound) { m.x = rightBound; m.vx = -Math.abs(m.vx) }
            dir = m.vx > 0 ? 1 : -1
          }
          m.dir = dir
          m.x = clamp(m.x, 0, LEVEL.length - m.def.width)
        } else {
          // espectro: patrols platform, a bit vertical bob
          const leftBound = m.spawn.x - m.spawn.patrol
          const rightBound = m.spawn.x + m.spawn.patrol
          m.x += (m.vx > 0 ? 1 : -1) * m.def.speed * dt
          if (m.x < leftBound) { m.x = leftBound; m.vx = Math.abs(m.vx) }
          if (m.x > rightBound) { m.x = rightBound; m.vx = -Math.abs(m.vx) }
          m.dir = m.vx > 0 ? 1 : -1
          // gentle bob to feel alive
          m.y = m.spawn.y + Math.sin(g.t / 450 + i) * 4
          m.x = clamp(m.x, 0, LEVEL.length - m.def.width)
        }

        // contact damage
        if (
          intersects(g.player.x, g.player.y, GAME.playerW, GAME.playerH, m.x, m.y, m.def.width, m.def.height)
        ) {
          triggerDamage(g)
        }

        // sync animated pos
        monsterPos[i].x.setValue(m.x)
        monsterPos[i].y.setValue(m.y)
      }

      // waves
      for (let i = 0; i < g.waves.length; i++) {
        const w = g.waves[i]
        const slot = wavePos[i]
        if (!w.alive) {
          if (slot) slot.opacity.setValue(0)
          continue
        }
        w.x += w.vx * dt
        if (w.x < 0 || w.x > LEVEL.length) {
          w.alive = false
          if (slot) slot.opacity.setValue(0)
          continue
        }
        if (slot) {
          slot.x.setValue(w.x)
          slot.y.setValue(w.y)
          slot.opacity.setValue(1)
        }
        // hit player
        if (intersects(g.player.x, g.player.y, GAME.playerW, GAME.playerH, w.x, w.y, 26, 14)) {
          w.alive = false
          if (slot) slot.opacity.setValue(0)
          triggerDamage(g)
        }
      }

      // items pickup
      for (let i = 0; i < g.items.length; i++) {
        const it = g.items[i]
        if (!it.alive) continue
        if (intersects(g.player.x, g.player.y, GAME.playerW, GAME.playerH, it.def.x, it.def.y, 26, 26)) {
          it.alive = false
          itemPos[i].opacity.setValue(0)
          if (it.def.kind === 'bateria') {
            g.flashCooldownUntil = 0 // recharge
            g.score += 40
            syncHud(g, 'Batería: flash recargado.')
            showBanner('BATERÍA +FLASH')
          } else {
            g.flashBoosts = Math.min(GAME.maxFlashBoosts, g.flashBoosts + 1)
            g.score += 60
            syncHud(g, 'Carrete: alcance de flash mejorado.')
            showBanner('LENTE +ALCANCE')
          }
        }
      }

      // camera follow
      const viewW = 340 // approximate; will look fine, arena clips
      const targetCam = clamp(g.player.x - viewW * 0.35, 0, Math.max(0, LEVEL.length - viewW))
      g.cameraX = g.cameraX + (targetCam - g.cameraX) * Math.min(1, dt * 6)

      // sync animated values
      playerX.setValue(g.player.x)
      playerY.setValue(g.player.y)
      cameraX.setValue(-g.cameraX)

      // update flash-ready status in HUD only when it flips (no setState per frame)
      const ready = g.t >= g.flashCooldownUntil
      if (ready !== lastHudReadyRef.current) {
        lastHudReadyRef.current = ready
        setHud((prev) => ({ ...prev, flashReady: ready }))
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [cameraX, finishGame, itemPos, monsterPos, playerX, playerY, showBanner, syncHud, triggerDamage, wavePos])

  // cleanup timers
  useEffect(() => {
    return () => {
      if (blinkTimer.current) clearTimeout(blinkTimer.current)
      if (bannerTimer.current) clearTimeout(bannerTimer.current)
      if (endTimerRef.current) clearTimeout(endTimerRef.current)
    }
  }, [])

  // controls
  const pressLeftIn = useCallback(() => {
    inputRef.current.left = true
  }, [])
  const pressLeftOut = useCallback(() => {
    inputRef.current.left = false
  }, [])
  const pressRightIn = useCallback(() => {
    inputRef.current.right = true
  }, [])
  const pressRightOut = useCallback(() => {
    inputRef.current.right = false
  }, [])

  // derived static render lists
  const platformViews = useMemo(() => LEVEL.platforms, [])
  const monsterViews = useMemo(() => LEVEL.monsters, [])
  const itemViews = useMemo(() => LEVEL.items, [])

  const flashRange = GAME.flashRange + hud.flashBoosts * GAME.flashRangeBoost

  return (
    <View style={styles.root}>
      <View style={styles.hud}>
        <View style={styles.hudBlock}>
          <Text style={styles.hudLabel}>MONSTRUOS</Text>
          <Text style={styles.hudValue}>
            {hud.monstersLeft}/{LEVEL.monsters.length}
          </Text>
        </View>
        <View style={styles.hudBlock}>
          <Text style={styles.hudLabel}>SCORE</Text>
          <Text style={styles.hudValue}>{formatScore(hud.score)}</Text>
        </View>
        <View style={styles.hudBlock}>
          <Text style={styles.hudLabel}>VIDAS</Text>
          <Text style={[styles.hudValue, styles.hudHearts]}>{hearts(hud.lives)}</Text>
        </View>
        <View style={styles.hudBlock}>
          <Text style={styles.hudLabel}>FLASH</Text>
          <Text style={[styles.hudValue, { color: hud.flashReady ? FOLIO.cyan : FOLIO.muted }]}>
            {hud.flashReady ? 'LISTO' : '...'}
          </Text>
        </View>
      </View>

      <View style={styles.viewfinder}>
        <Text style={styles.viewfinderText}>◢ SHUTTER QUEST · REC ◣</Text>
        <Text style={styles.viewfinderSub}>{hud.status}</Text>
      </View>

      <View style={styles.arena}>
        {/* world */}
        <Animated.View style={[styles.world, { transform: [{ translateX: cameraX }] }]}>
          {/* platforms */}
          {platformViews.map((p, idx) => (
            <View
              key={`p-${idx}`}
              style={[
                styles.platform,
                {
                  left: p.x,
                  top: p.y,
                  width: p.w,
                  height: p.h,
                  borderTopColor: FOLIO.platformBorder,
                  backgroundColor: FOLIO.platform,
                },
              ]}
            />
          ))}

          {/* end marker */}
          <View style={[styles.endMarker, { left: LEVEL.length - 140, top: LEVEL.groundY - 120 }]}>
            <Text style={styles.endMarkerText}>ZONA DE CAPTURA</Text>
          </View>

          {/* items */}
          {itemViews.map((it, i) => (
            <Animated.View
              key={it.id}
              style={[
                styles.item,
                {
                  left: 0,
                  top: 0,
                  opacity: itemPos[i].opacity,
                  transform: [{ translateX: itemPos[i].x }, { translateY: itemPos[i].y }],
                },
              ]}
            >
              <Text style={styles.itemEmoji}>{it.kind === 'bateria' ? '🔋' : '🎞️'}</Text>
              <Text style={styles.itemLabel}>{it.kind === 'bateria' ? 'BATERÍA' : 'LENTE'}</Text>
            </Animated.View>
          ))}

          {/* monsters */}
          {monsterViews.map((m, i) => {
            const def = MONSTERS[m.defId]
            return (
              <Animated.View
                key={`m-${i}`}
                style={[
                  styles.monster,
                  {
                    width: def.width,
                    height: def.height,
                    opacity: monsterPos[i].opacity,
                    transform: [{ translateX: monsterPos[i].x }, { translateY: monsterPos[i].y }],
                  },
                ]}
              >
                <View style={[styles.monsterGlow, { backgroundColor: def.color }]} />
                <Text style={{ fontSize: Math.round(def.width * 0.78) }}>{def.emoji}</Text>
                {def.kind === 'jefe' ? <Text style={styles.bossTag}>JEFE</Text> : null}
              </Animated.View>
            )
          })}

          {/* waves */}
          {wavePos.map((w, i) => (
            <Animated.View
              key={`w-${i}`}
              style={[
                styles.wave,
                {
                  opacity: w.opacity,
                  transform: [{ translateX: w.x }, { translateY: w.y }],
                },
              ]}
            >
              <Text style={styles.waveText}>◈◈</Text>
            </Animated.View>
          ))}

          {/* player */}
          <Animated.View
            style={[
              styles.player,
              {
                opacity: playerBlink ? 0.35 : 1,
                transform: [{ translateX: Animated.add(playerX, recoilX) }, { translateY: playerY }],
              },
            ]}
          >
            <View style={styles.playerBody}>
              <Text style={styles.playerEmoji}>📷</Text>
              <View style={[styles.playerCap, { borderColor: FOLIO.warm }]} />
            </View>
            <View style={[styles.playerDir, facing === 1 ? styles.playerDirRight : styles.playerDirLeft]}>
              <Text style={styles.playerDirText}>{facing === 1 ? '▶' : '◀'}</Text>
            </View>
          </Animated.View>

          {/* flash cone */}
          {flashOn ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.flashCone,
                {
                  left: 0,
                  top: 0,
                  opacity: flashOpacity,
                  width: flashRange,
                  transform: [
                    { translateX: Animated.add(playerX, new Animated.Value(facing === 1 ? GAME.playerW : -flashRange)) },
                    { translateY: Animated.add(playerY, new Animated.Value(2)) },
                  ],
                },
              ]}
            >
              <View style={[styles.flashBeam, { borderColor: FOLIO.cyan, backgroundColor: 'rgba(92,225,230,0.18)' }]} />
              <Text style={[styles.flashText, { color: FOLIO.cyan }]}>FLASH</Text>
            </Animated.View>
          ) : null}
        </Animated.View>

        {/* banner */}
        {banner ? (
          <View style={styles.banner} pointerEvents="none">
            <Text style={styles.bannerText}>{banner}</Text>
          </View>
        ) : null}

        {/* vignette corners */}
        <View style={[styles.corner, styles.cornerTL]} pointerEvents="none" />
        <View style={[styles.corner, styles.cornerTR]} pointerEvents="none" />
        <View style={[styles.corner, styles.cornerBL]} pointerEvents="none" />
        <View style={[styles.corner, styles.cornerBR]} pointerEvents="none" />
      </View>

      <Text style={styles.controlsHint}>Caza monstruos con el flash. No los toques sin cegarlos.</Text>

      <View style={styles.controls}>
        <View style={styles.movePad}>
          <Text style={styles.padLabel}>MOVER</Text>
          <View style={styles.moveRow}>
            <Pressable
              onPressIn={pressLeftIn}
              onPressOut={pressLeftOut}
              accessibilityRole="button"
              accessibilityLabel="Mover izquierda"
              style={({ pressed }) => [styles.ctrlBtn, styles.ctrlBtnHalf, pressed && styles.ctrlBtnPressed]}
            >
              <Text style={styles.ctrlBtnText}>◀</Text>
            </Pressable>
            <Pressable
              onPressIn={pressRightIn}
              onPressOut={pressRightOut}
              accessibilityRole="button"
              accessibilityLabel="Mover derecha"
              style={({ pressed }) => [styles.ctrlBtn, styles.ctrlBtnHalf, pressed && styles.ctrlBtnPressed]}
            >
              <Text style={styles.ctrlBtnText}>▶</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.actionPad}>
          <Text style={styles.padLabel}>ACCIÓN</Text>
          <View style={styles.actionRow}>
            <Pressable
              onPressIn={doJump}
              accessibilityRole="button"
              accessibilityLabel="Saltar"
              style={({ pressed }) => [styles.ctrlBtn, styles.jumpBtn, pressed && styles.ctrlBtnPressed]}
            >
              <Text style={styles.jumpText}>SALTAR</Text>
            </Pressable>
            <Pressable
              onPressIn={doFlash}
              accessibilityRole="button"
              accessibilityLabel="Disparar flash"
              style={({ pressed }) => [
                styles.ctrlBtn,
                styles.flashBtn,
                !hud.flashReady && styles.flashBtnDisabled,
                pressed && hud.flashReady && styles.ctrlBtnPressed,
              ]}
            >
              <Text style={styles.flashBtnIcon}>⚡</Text>
              <Text style={styles.flashBtnText}>FLASH</Text>
              <Text style={styles.flashBtnSub}>DISPARAR</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.28)',
    backgroundColor: FOLIO.panel,
    borderRadius: radius.md,
  },
  hudBlock: { alignItems: 'center', flex: 1 },
  hudLabel: { color: FOLIO.muted, fontSize: 8, letterSpacing: 1.4, fontFamily: fonts.sans },
  hudValue: { color: FOLIO.text, fontSize: 14, marginTop: 2, fontFamily: fonts.sans, fontWeight: '700' },
  hudHearts: { color: FOLIO.warm, fontSize: 12, letterSpacing: 1 },
  viewfinder: { marginTop: 8, marginBottom: 6, paddingHorizontal: 2 },
  viewfinderText: { color: FOLIO.cyan, fontSize: 9, letterSpacing: 1.8, fontFamily: fonts.sans },
  viewfinderSub: { color: FOLIO.muted, fontSize: 10, marginTop: 3, fontFamily: fonts.sans },

  arena: {
    height: GAME.worldHeight,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.35)',
    backgroundColor: FOLIO.bg,
    overflow: 'hidden',
  },
  world: { position: 'absolute', left: 0, top: 0, width: LEVEL.length, height: GAME.worldHeight },

  platform: {
    position: 'absolute',
    borderTopWidth: 2,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftColor: 'rgba(245,184,149,0.2)',
    borderRightColor: 'rgba(245,184,149,0.2)',
    borderBottomColor: 'rgba(0,0,0,0.35)',
  },
  endMarker: {
    position: 'absolute',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,180,105,0.35)',
    borderRadius: radius.sm,
    backgroundColor: 'rgba(255,180,105,0.06)',
  },
  endMarkerText: { color: FOLIO.warm, fontSize: 8, letterSpacing: 1.6 },

  item: { position: 'absolute', width: 40, height: 40, alignItems: 'center' },
  itemEmoji: { fontSize: 22 },
  itemLabel: { color: FOLIO.muted, fontSize: 6, letterSpacing: 0.8, marginTop: 1 },

  monster: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  monsterGlow: { position: 'absolute', width: '120%', height: '120%', borderRadius: 999, opacity: 0.12 },
  bossTag: {
    position: 'absolute',
    top: -12,
    color: FOLIO.warm,
    fontSize: 7,
    letterSpacing: 1.2,
    fontWeight: '700',
  },

  wave: {
    position: 'absolute',
    width: 34,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveText: { color: '#A78BFA', fontSize: 16, fontWeight: '700', letterSpacing: -2 },

  player: { position: 'absolute', width: GAME.playerW, height: GAME.playerH },
  playerBody: {
    flex: 1,
    borderWidth: 1,
    borderColor: FOLIO.warm,
    backgroundColor: 'rgba(36,27,23,0.92)',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerEmoji: { fontSize: 18 },
  playerCap: { position: 'absolute', top: 3, width: 16, height: 4, borderTopWidth: 2, borderRadius: 2 },
  playerDir: { position: 'absolute', top: 14 },
  playerDirRight: { right: -10 },
  playerDirLeft: { left: -10 },
  playerDirText: { color: FOLIO.cyan, fontSize: 9, fontWeight: '700' },

  flashCone: {
    position: 'absolute',
    height: 40,
    justifyContent: 'center',
  },
  flashBeam: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
  },
  flashText: {
    position: 'absolute',
    alignSelf: 'center',
    fontSize: 8,
    letterSpacing: 2,
    fontWeight: '700',
  },

  banner: {
    position: 'absolute',
    top: 18,
    alignSelf: 'center',
    backgroundColor: 'rgba(20,15,13,0.84)',
    borderWidth: 1,
    borderColor: FOLIO.cyan,
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  bannerText: { color: FOLIO.cyan, fontSize: 11, fontWeight: '700', letterSpacing: 1.2 },

  corner: { position: 'absolute', width: 16, height: 16, borderColor: 'rgba(245,184,149,0.55)' },
  cornerTL: { top: 6, left: 6, borderTopWidth: 1, borderLeftWidth: 1 },
  cornerTR: { top: 6, right: 6, borderTopWidth: 1, borderRightWidth: 1 },
  cornerBL: { bottom: 6, left: 6, borderBottomWidth: 1, borderLeftWidth: 1 },
  cornerBR: { bottom: 6, right: 6, borderBottomWidth: 1, borderRightWidth: 1 },

  controlsHint: { color: FOLIO.muted, fontSize: 10, marginTop: 8, marginBottom: 6, fontFamily: fonts.sans },
  controls: { flexDirection: 'row', gap: 10 },
  movePad: { flex: 1 },
  actionPad: { flex: 1.2 },
  padLabel: { color: FOLIO.muted, fontSize: 8, letterSpacing: 1.5, marginBottom: 6, fontFamily: fonts.sans },
  moveRow: { flexDirection: 'row', gap: 8 },
  actionRow: { flexDirection: 'row', gap: 8 },
  ctrlBtn: {
    borderWidth: 1,
    borderColor: 'rgba(245,184,149,0.35)',
    backgroundColor: 'rgba(36,27,23,0.9)',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 62,
  },
  ctrlBtnHalf: { flex: 1 },
  ctrlBtnPressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  ctrlBtnText: { color: FOLIO.text, fontSize: 24, fontWeight: '700' },
  jumpBtn: { flex: 0.9 },
  jumpText: { color: FOLIO.text, fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  flashBtn: {
    flex: 1.2,
    borderColor: FOLIO.cyan,
    backgroundColor: 'rgba(92,225,230,0.12)',
    paddingVertical: 8,
  },
  flashBtnDisabled: { opacity: 0.45 },
  flashBtnIcon: { color: FOLIO.cyan, fontSize: 18 },
  flashBtnText: { color: FOLIO.cyan, fontSize: 14, fontWeight: '900', letterSpacing: 1.2, marginTop: 2 },
  flashBtnSub: { color: FOLIO.text, fontSize: 7, letterSpacing: 1.4, marginTop: 2 },
})
