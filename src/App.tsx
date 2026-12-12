import { useDashboardController } from '@/controllers/useDashboardController'
import { AnnouncementsSection } from '@/views/admin/AnnouncementsSection'
import { EditPesilatPageView } from '@/views/admin/EditPesilatPageView'
import { MemberRosterSection } from '@/views/admin/MemberRosterSection'
import { RankingSection } from '@/views/admin/RankingSection'
import { TonightsSessionHero } from '@/views/admin/TonightsSessionHero'
import { YuranPageView } from '@/views/admin/YuranPageView'
import { LoginPageView } from '@/views/auth/LoginPageView'
import { ToastHost } from '@/views/components/ToastHost'
import { AppShell } from '@/views/layout/AppShell'
import { PesilatParentView } from '@/views/member/PesilatParentView'
import { CreateAnnouncementModal } from '@/views/modals/CreateAnnouncementModal'
import { DigitalIdModal } from '@/views/modals/DigitalIdModal'
import { EditRankingModal } from '@/views/modals/EditRankingModal'
import { QuickCheckInModal } from '@/views/modals/QuickCheckInModal'
import { RegisterPesilatModal } from '@/views/modals/RegisterPesilatModal'
import { WhatsAppReminderModal } from '@/views/modals/WhatsAppReminderModal'

export function App() {
  const controller = useDashboardController()

  return (
    <>
      <ToastHost />

      {!controller.authSession || controller.portal === 'login' ? (
        <LoginPageView controller={controller} />
      ) : (
        <AppShell controller={controller}>
          {controller.portal === 'admin' ? (
            controller.adminPage === 'yuran' ? (
              <YuranPageView controller={controller} />
            ) : controller.adminPage === 'edit_pesilat' ? (
              <EditPesilatPageView controller={controller} />
            ) : (
              <div className="space-y-6">
                {/* Priority 1: Nearest Event / Session Hero & Live Attendance */}
                <TonightsSessionHero controller={controller} />

                {/* Monthly Ranking Board (Terbaik Kanak-Kanak/Remaja & Adab Terbaik) */}
                <RankingSection controller={controller} />

                {/* Active Member Roster with Belt Filter & Instant Digital ID */}
                <MemberRosterSection controller={controller} />

                {/* Tier 3 Contextual Support: Milestone Announcements */}
                <AnnouncementsSection controller={controller} />
              </div>
            )
          ) : (
            <PesilatParentView controller={controller} />
          )}
        </AppShell>
      )}

      {/* Operational Modals (1-2 click workflows) */}
      <QuickCheckInModal controller={controller} />
      <DigitalIdModal controller={controller} />
      <WhatsAppReminderModal controller={controller} />
      <RegisterPesilatModal controller={controller} />
      <CreateAnnouncementModal controller={controller} />
      <EditRankingModal controller={controller} />
    </>
  )
}

export default App
