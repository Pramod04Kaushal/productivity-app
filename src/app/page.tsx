
import AppShell from "@/components/layout/AppShell";
import CalendarPanel from "@/components/calendar/CalendarPanel";
import DailyOverview from "@/components/dashboard/DailyOverview";

export default function Home() {
  return (
    <AppShell>
      <div className="dashboard-page">
        <div className="dashboard-welcome">
          <div>
            <h1>Good afternoon, Pramod</h1>
            <p>Here's an overview of your productivity today.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <CalendarPanel />
          <DailyOverview />
        </div>
      </div>
    </AppShell>
  );
}
