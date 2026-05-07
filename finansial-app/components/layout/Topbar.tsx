import { Bell } from "lucide-react";

import ThemeSwitcher from "./ThemeSwitcher";

export default function Topbar() {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-bold text-foreground">
          Financial Overview
        </h2>

        <p className="mt-1 text-muted">
          Monitor your debt health and cashflow.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <ThemeSwitcher />

        <button className="relative rounded-2xl border border-border bg-card p-3 text-foreground">
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
      </div>
    </div>
  );
}