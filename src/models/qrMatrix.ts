/**
 * Deterministic 21x21 QR matrix generator shared by QrCodeSvg and Canvas PNG/JPEG card export.
 */
export function buildQrMatrix(value: string): { grid: number; rects: Array<{ x: number; y: number }> } {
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

  for (let i = 8; i < grid - 8; i++) {
    matrix[6][i] = i % 2 === 0
    matrix[i][6] = i % 2 === 0
  }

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
}
