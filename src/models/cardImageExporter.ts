import clubLogoUrl from '@/assets/club-logo.png'
import { BENGKUNG_SPECS, computeGradingReadiness } from './bengkungModel'
import { formatMemberGelanggangHeader } from './gelanggangModel'
import { buildQrMatrix } from './qrMatrix'
import type { GelanggangMeta, Pesilat } from './types'

export type CardExportFormat = 'png' | 'jpeg'

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  opts: {
    bg: string
    border?: string
    textColor: string
    dotColor?: string
    dotBorder?: string
    height?: number
    fontSize?: number
  },
): number {
  const height = opts.height ?? 30
  const fontSize = opts.fontSize ?? 14
  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`
  const textWidth = ctx.measureText(text).width
  const dotSpace = opts.dotColor ? 16 : 0
  const padX = 14
  const width = Math.ceil(textWidth + dotSpace + padX * 2)

  drawRoundedRect(ctx, x, y, width, height, height / 2)
  ctx.fillStyle = opts.bg
  ctx.fill()
  if (opts.border) {
    ctx.strokeStyle = opts.border
    ctx.lineWidth = 1.25
    ctx.stroke()
  }

  let cursorX = x + padX
  if (opts.dotColor) {
    ctx.beginPath()
    ctx.arc(cursorX + 4, y + height / 2, 4.5, 0, Math.PI * 2)
    ctx.fillStyle = opts.dotColor
    ctx.fill()
    if (opts.dotBorder) {
      ctx.strokeStyle = opts.dotBorder
      ctx.lineWidth = 1
      ctx.stroke()
    }
    cursorX += dotSpace
  }

  ctx.fillStyle = opts.textColor
  ctx.textBaseline = 'middle'
  ctx.fillText(text, cursorX, y + height / 2 + 0.5)
  return width
}

/**
 * Generates a standalone high-resolution (1040x620) Kad Ahli / Jurulatih Digital
 * as PNG (transparent outside rounded corners) or JPEG, with NO white page background.
 */
export async function exportDigitalCardImage(
  member: Pesilat,
  meta: GelanggangMeta,
  format: CardExportFormat,
): Promise<string> {
  const W = 1040
  const H = 620
  const RADIUS = format === 'png' ? 44 : 0

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Kanvas tidak disokong oleh pelayar ini.')

  const isJurulatih = member.category === 'Jurulatih'
  const readiness = computeGradingReadiness(member)
  const gelanggangHeader = formatMemberGelanggangHeader(member)
  const bengkungSpec = BENGKUNG_SPECS[member.bengkung]

  // Clip to rounded card for PNG (transparent outside corners) or full-bleed for JPEG
  ctx.save()
  if (RADIUS > 0) {
    drawRoundedRect(ctx, 0, 0, W, H, RADIUS)
    ctx.clip()
  }

  // Card Gradient Background
  const grad = ctx.createLinearGradient(0, 0, W, H)
  if (isJurulatih) {
    grad.addColorStop(0, '#18181B')
    grad.addColorStop(0.5, '#450A0A')
    grad.addColorStop(1, '#991B1B')
  } else {
    grad.addColorStop(0, '#B91C1C')
    grad.addColorStop(0.5, '#DC2626')
    grad.addColorStop(1, '#EF4444')
  }
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)

  // Soft decorative top-right highlight glow
  const glow = ctx.createRadialGradient(W - 110, 60, 10, W - 110, 60, 280)
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.22)')
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)

  // Load images in parallel (club logo + optional member avatar)
  const [logoImg, avatarImg] = await Promise.all([
    loadImage(clubLogoUrl),
    member.avatarUrl ? loadImage(member.avatarUrl) : Promise.resolve(null),
  ])

  // Header Row
  const padX = 52
  const headerY = 48
  let titleX = padX

  if (logoImg) {
    ctx.drawImage(logoImg, padX, headerY, 64, 64)
    titleX = padX + 80
  }

  ctx.textBaseline = 'top'
  ctx.font = '800 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  ctx.fillStyle = '#FEE2E2'
  ctx.fillText(isJurulatih ? 'KAD JURULATIH RASMI' : 'KAD AHLI RASMI', titleX, headerY + 2)

  ctx.font = '800 22px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(gelanggangHeader.title, titleX, headerY + 24)

  ctx.font = '500 16px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  ctx.fillStyle = 'rgba(254, 226, 226, 0.88)'
  ctx.fillText(gelanggangHeader.subtitle, titleX, headerY + 52)

  // Top-right Status Pill
  const statusPillText = member.status
  ctx.font = '700 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  const statusW = Math.ceil(ctx.measureText(statusPillText).width + 44)
  drawPill(ctx, W - padX - statusW, headerY + 6, statusPillText, {
    bg: 'rgba(255, 255, 255, 0.2)',
    border: 'rgba(255, 255, 255, 0.3)',
    textColor: '#FFFFFF',
    dotColor: '#6EE7B7',
    height: 36,
    fontSize: 15,
  })

  // Inner Frosted Glass Panel
  const panelX = padX
  const panelY = 152
  const panelW = W - padX * 2
  const panelH = 368
  drawRoundedRect(ctx, panelX, panelY, panelW, panelH, 28)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  // QR Code Box (Left side inside panel)
  const qrBoxSize = 264
  const qrBoxX = panelX + 42
  const qrBoxY = panelY + (panelH - qrBoxSize) / 2
  drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 22)
  ctx.fillStyle = '#FFFFFF'
  ctx.fill()

  const { grid, rects } = buildQrMatrix(member.memberCode)
  const qrPad = 20
  const cellSize = (qrBoxSize - qrPad * 2) / grid
  ctx.fillStyle = '#0F172A'
  for (const cell of rects) {
    drawRoundedRect(
      ctx,
      qrBoxX + qrPad + cell.x * cellSize,
      qrBoxY + qrPad + cell.y * cellSize,
      cellSize * 0.92,
      cellSize * 0.92,
      cellSize * 0.18,
    )
    ctx.fill()
  }

  // Right Info Block inside Panel
  const infoX = qrBoxX + qrBoxSize + 44
  const infoTopY = panelY + 52

  // Avatar Circle (Profile Picture or Initials)
  const avatarSize = 78
  ctx.save()
  ctx.beginPath()
  ctx.arc(infoX + avatarSize / 2, infoTopY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2)
  ctx.closePath()
  ctx.clip()

  if (avatarImg) {
    ctx.drawImage(avatarImg, infoX, infoTopY, avatarSize, avatarSize)
  } else {
    ctx.fillStyle = isJurulatih ? '#18181B' : '#FEE2E2'
    ctx.fillRect(infoX, infoTopY, avatarSize, avatarSize)
    const initials = member.fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase()
    ctx.fillStyle = isJurulatih ? '#FECACA' : '#991B1B'
    ctx.font = '800 28px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(initials, infoX + avatarSize / 2, infoTopY + avatarSize / 2 + 1)
    ctx.textAlign = 'left'
  }
  ctx.restore()

  // Avatar ring
  ctx.beginPath()
  ctx.arc(infoX + avatarSize / 2, infoTopY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)'
  ctx.lineWidth = 3
  ctx.stroke()

  // Name & Member Code beside Avatar
  const nameX = infoX + avatarSize + 20
  const maxNameW = panelX + panelW - nameX - 28
  ctx.textBaseline = 'top'
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '800 30px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'

  // Shrink name font slightly if very long
  let displayName = member.fullName
  if (ctx.measureText(displayName).width > maxNameW) {
    ctx.font = '800 24px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  }
  while (ctx.measureText(displayName).width > maxNameW && displayName.length > 6) {
    displayName = `${displayName.slice(0, -2)}…`
  }
  ctx.fillText(displayName, nameX, infoTopY + 10)

  ctx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillStyle = '#FEE2E2'
  ctx.fillText(member.memberCode, nameX, infoTopY + 48)

  // Badges Row (Bengkung + Fee Status)
  const badgesY = infoTopY + avatarSize + 28
  const bengkungPalette: Record<string, { bg: string; text: string; border: string }> = {
    Putih: { bg: '#F1F5F9', text: '#334155', border: '#CBD5E1' },
    Hijau: { bg: '#ECFDF5', text: '#065F46', border: '#A7F3D0' },
    Merah: { bg: '#FEF2F2', text: '#991B1B', border: '#FECACA' },
    Hitam: { bg: '#0F172A', text: '#FDE68A', border: '#334155' },
  }
  const bp = bengkungPalette[member.bengkung] ?? bengkungPalette.Putih

  const bengkungW = drawPill(ctx, infoX, badgesY, `Bengkung ${member.bengkung}`, {
    bg: bp.bg,
    border: bp.border,
    textColor: bp.text,
    dotColor: bengkungSpec.swatchHex,
    dotBorder: member.bengkung === 'Hitam' ? 'rgba(253,230,138,0.8)' : 'rgba(0,0,0,0.2)',
    height: 36,
    fontSize: 15,
  })

  if (!isJurulatih) {
    const isPaid = member.feeStatus === 'Lunas'
    drawPill(ctx, infoX + bengkungW + 12, badgesY, member.feeStatus, {
      bg: isPaid ? '#ECFDF5' : '#FEF2F2',
      border: isPaid ? '#A7F3D0' : '#FECACA',
      textColor: isPaid ? '#065F46' : '#991B1B',
      dotColor: isPaid ? '#10B981' : '#DC2626',
      height: 36,
      fontSize: 15,
    })
  }

  // Grading Readiness & I/C details
  ctx.textBaseline = 'top'
  ctx.font = '600 17px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
  ctx.fillText(
    `${readiness.statusLabel}  ·  ${member.totalSessions} sesi keseluruhan`,
    infoX,
    badgesY + 54,
  )

  if (member.icNumber) {
    ctx.font = '500 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.fillStyle = 'rgba(254, 226, 226, 0.85)'
    ctx.fillText(`No. I/C: ${member.icNumber}`, infoX, badgesY + 86)
  }

  // Footer Row
  const footerY = H - 56
  ctx.font = '600 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)'
  ctx.fillText(`Tarikh Sertai: ${member.joinedDate}`, padX, footerY)

  ctx.textAlign = 'right'
  ctx.fillText(meta.brandCredit, W - padX, footerY)
  ctx.textAlign = 'left'

  ctx.restore()

  const mime = format === 'png' ? 'image/png' : 'image/jpeg'
  const ext = format === 'png' ? 'png' : 'jpg'
  const dataUrl = canvas.toDataURL(mime, format === 'jpeg' ? 0.94 : undefined)

  const link = document.createElement('a')
  const safeCode = member.memberCode.replace(/[^A-Za-z0-9-_]/g, '')
  link.download = `Kad-Ahli-${safeCode}.${ext}`
  link.href = dataUrl
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  return link.download
}
