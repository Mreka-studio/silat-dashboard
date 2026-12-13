import { useState } from 'react'
import { Copy, Download, Image as ImageIcon, ShieldCheck } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { computeGradingReadiness } from '@/models/bengkungModel'
import { exportDigitalCardImage, type CardExportFormat } from '@/models/cardImageExporter'
import { formatMemberGelanggangHeader } from '@/models/gelanggangModel'
import { BengkungBadge, FeeStatusBadge } from '@/views/components/BengkungBadge'
import { MemberAvatar } from '@/views/components/MemberAvatar'
import { NativeModal } from '@/views/components/NativeModal'
import { QrCodeSvg } from '@/views/components/QrCodeSvg'
import { notify } from '@/views/components/ToastHost'
import { ActionButton } from '@/views/components/UiControls'

export function DigitalIdModal({ controller }: { controller: DashboardController }) {
  const { meta, activeDigitalIdMember, setActiveDigitalIdMember } = controller
  const member = activeDigitalIdMember

  const isJurulatih = member?.category === 'Jurulatih'
  const readiness = member ? computeGradingReadiness(member) : null
  const gelanggangHeader = member ? formatMemberGelanggangHeader(member) : null
  const [exporting, setExporting] = useState<CardExportFormat | null>(null)

  const handleCopyCode = async () => {
    if (!member) return
    try {
      await navigator.clipboard.writeText(member.memberCode)
      notify.success(`Kod ${member.memberCode} disalin`)
    } catch {
      notify.info(`Kod ahli: ${member.memberCode}`)
    }
  }

  const handleDownloadCard = async (format: CardExportFormat) => {
    if (!member) return
    setExporting(format)
    try {
      const filename = await exportDigitalCardImage(member, meta, format)
      notify.success(`Kad berjaya dimuat turun (${format.toUpperCase()})`, {
        description: filename,
      })
    } catch {
      notify.error('Gagal menjana gambar kad')
    } finally {
      setExporting(null)
    }
  }

  return (
    <NativeModal
      open={Boolean(member)}
      onClose={() => setActiveDigitalIdMember(null)}
      title={isJurulatih ? 'Kad Jurulatih Digital' : 'Kad Ahli Digital'}
      subtitle={member ? `${member.fullName} · ${member.memberCode}` : undefined}
      maxWidthClass="max-w-lg"
    >
      {member && readiness && (
        <div className="space-y-4">
          <div
            id="printable-digital-id"
            className={`relative overflow-hidden rounded-3xl p-6 text-white shadow-xl print:shadow-none ${
              isJurulatih
                ? 'bg-gradient-to-br from-[#18181B] via-[#450A0A] to-[#991B1B]'
                : 'bg-gradient-to-br from-[#B91C1C] via-[#DC2626] to-[#EF4444]'
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/20 blur-3xl"
            />

            <div className="relative space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-red-100">
                    {isJurulatih ? 'Kad Jurulatih Rasmi' : 'Kad Ahli Rasmi'}
                  </p>
                  <p className="text-sm font-bold text-white">
                    {gelanggangHeader?.title ?? meta.branchName}
                  </p>
                  {gelanggangHeader && (
                    <p className="text-[11px] text-red-100/85">{gelanggangHeader.subtitle}</p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold text-white">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-200" />
                  {member.status}
                </span>
              </div>

              <div className="rounded-2xl border border-white/25 bg-white/16 p-4 backdrop-blur-md">
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                  <div className="rounded-xl bg-white p-2.5 shadow-sm">
                    <QrCodeSvg value={member.memberCode} size={116} />
                  </div>
                  <div className="min-w-0 flex-1 text-center sm:text-left">
                    <div className="flex flex-col items-center gap-2 sm:flex-row">
                      <MemberAvatar
                        fullName={member.fullName}
                        avatarUrl={member.avatarUrl}
                        category={member.category}
                        size="lg"
                        className="ring-white/60"
                      />
                      <div className="min-w-0">
                        <h2 className="text-lg font-extrabold text-white">{member.fullName}</h2>
                        <p className="font-mono text-xs font-semibold text-red-100">
                          {member.memberCode}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                      <BengkungBadge level={member.bengkung} />
                      {!isJurulatih && <FeeStatusBadge status={member.feeStatus} />}
                    </div>
                    <p className="mt-2.5 text-xs text-white/85">
                      {readiness.statusLabel} · {member.totalSessions} sesi keseluruhan
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-white/80">
                <span>Tarikh Sertai: {member.joinedDate}</span>
                <span>{meta.brandCredit}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 print:hidden">
            <ActionButton
              variant="outline"
              size="md"
              icon={<Copy className="h-4 w-4" />}
              onClick={handleCopyCode}
            >
              Salin Kod
            </ActionButton>
            <ActionButton
              variant="soft"
              size="md"
              disabled={exporting !== null}
              icon={<ImageIcon className="h-4 w-4" />}
              onClick={() => handleDownloadCard('jpeg')}
            >
              {exporting === 'jpeg' ? 'Menjana...' : 'Muat Turun JPEG'}
            </ActionButton>
            <ActionButton
              variant="primary"
              size="md"
              disabled={exporting !== null}
              icon={<Download className="h-4 w-4" />}
              onClick={() => handleDownloadCard('png')}
            >
              {exporting === 'png' ? 'Menjana...' : 'Muat Turun PNG'}
            </ActionButton>
          </div>
        </div>
      )}
    </NativeModal>
  )
}
