import { useMemo } from 'react'
import { buildQrMatrix } from '@/models/qrMatrix'

interface QrCodeSvgProps {
  value: string
  size?: number
  className?: string
}

/**
 * Deterministic visual QR matrix generator for Kad Ahli Digital / Kad Jurulatih Digital.
 */
export function QrCodeSvg({ value, size = 148, className = '' }: QrCodeSvgProps) {
  const cells = useMemo(() => buildQrMatrix(value), [value])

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
