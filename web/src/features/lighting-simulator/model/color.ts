export interface Rgb {
  r: number
  g: number
  b: number
}

/** Reutilizado por la UI para no generar basura en cada lectura. */
const scratch: Rgb = { r: 1, g: 1, b: 1 }

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value
}

/**
 * Aproximación estándar de temperatura de color (Kelvin) a sRGB.
 * Escribe el resultado en `out` para poder reutilizar el objeto.
 */
export function kelvinToRgb(kelvin: number, out: Rgb = scratch): Rgb {
  const temp = Math.min(Math.max(kelvin, 1500), 12000) / 100

  const r =
    temp <= 66 ? 255 : 329.698727446 * Math.pow(temp - 60, -0.1332047592)
  const g =
    temp <= 66
      ? 99.4708025861 * Math.log(temp) - 161.1195681661
      : 288.1221695283 * Math.pow(temp - 60, -0.0755148492)
  const b =
    temp >= 66
      ? 255
      : temp <= 19
        ? 0
        : 138.5177312231 * Math.log(temp - 10) - 305.0447927307

  out.r = clamp01(r / 255)
  out.g = clamp01(g / 255)
  out.b = clamp01(b / 255)
  return out
}

function channelToHex(value: number) {
  return Math.round(clamp01(value) * 255)
    .toString(16)
    .padStart(2, '0')
}

/** Color sRGB legible por CSS a partir de la temperatura en Kelvin. */
export function kelvinToHex(kelvin: number): string {
  const rgb = kelvinToRgb(kelvin, scratch)
  return `#${channelToHex(rgb.r)}${channelToHex(rgb.g)}${channelToHex(rgb.b)}`
}
