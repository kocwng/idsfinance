"use client";

import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  Brain,
  Goal,
  Settings,
} from "lucide-react";

const items = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Debts",
    icon: CreditCard,
  },
  {
    label: "Analytics",
    icon: BarChart3,
  },
  {
    label: "Goals",
    icon: Goal,
  },
  {
    label: "AI Assistant",
    icon: Brain,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 flex-col border-r border-border bg-card p-6 lg:flex">
      <h1 className="mb-10 text-3xl font-bold text-foreground">
        idsFinance
      </h1>

      <nav className="space-y-2">
        {items.map((item, index) => {
          const Icon = item.icon;

          const active = index === 0;

          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 transition ${
                active
                  ? "bg-primary text-black"
                  : "text-foreground hover:bg-background"
              }`}
            >
              <Icon size={20} />

              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}