import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

import MetricCards from "@/components/dashboard/MetricCards";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <MetricCards />
      </main>
    </div>
  );
}