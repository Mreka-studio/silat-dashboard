import { useMemo } from 'react'

interface QrCodeSvgProps {
  value: string
  size?: number
  className?: string
}

/**
 * Deterministic visual QR matrix generator for Kad Ahli Digital / Kad Jurulatih Digital.
 * Produces standard 3-corner finder patterns + deterministic data modules seeded from memberCode.
 */
export function QrCodeSvg({ value, size = 148, className = '' }: QrCodeSvgProps) {
  const cells = useMemo(() => {
    const grid = 21
    const matrix: boolean[][] = Array.from({ length: grid }, () => Array(grid).fill(false))

    const drawFinder = (r0: number, c0: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4
          matrix[r0 + r][c0 + c] = isBorder || isCenter
        }
      }
    }

    drawFinder(0, 0)
    drawFinder(0, grid - 7)
    drawFinder(grid - 7, 0)

    // Timing patterns
    for (let i = 8; i < grid - 8; i++) {
      matrix[6][i] = i % 2 === 0
      matrix[i][6] = i % 2 === 0
    }

    // Seed hash from value
    let seed = 2166136261
    for (let i = 0; i < value.length; i++) {
      seed ^= value.charCodeAt(i)
      seed = Math.imul(seed, 16777619)
    }

    const nextBit = () => {
      seed ^= seed << 13
      seed ^= seed >>> 17
      seed ^= seed << 5
      return (seed >>> 0) % 100 < 52
    }

    const inFinderZone = (r: number, c: number) =>
      (r < 8 && c < 8) || (r < 8 && c >= grid - 8) || (r >= grid - 8 && c < 8)

    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        if (inFinderZone(r, c) || r === 6 || c === 6) continue
        matrix[r][c] = nextBit()
      }
    }

    const rects: Array<{ x: number; y: number }> = []
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        if (matrix[r][c]) rects.push({ x: c, y: r })
      }
    }
    return { grid, rects }
  }, [value])

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${cells.grid + 2} ${cells.grid + 2}`}
      role="img"
      aria-label={`Kod QR Pengesahan ${value}`}
      className={className}
    >
      <rect x={-1} y={-1} width={cells.grid + 2} height={cells.grid + 2} rx={1.5} fill="#FFFFFF" />
      {cells.rects.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={0.92}
          height={0.92}
          rx={0.18}
          fill="#0F172A"
        />
      ))}
    </svg>
  )
}
