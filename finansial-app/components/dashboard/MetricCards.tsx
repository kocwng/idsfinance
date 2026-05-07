import {
  Wallet,
  Calendar,
  TrendingDown,
  CreditCard,
} from "lucide-react";

import Card from "../ui/Card";

const metrics = [
  {
    title: "Total Debt",
    value: "Rp 128.5M",
    icon: Wallet,
    trend: "-12%",
  },
  {
    title: "Monthly Due",
    value: "Rp 8.7M",
    icon: Calendar,
    trend: "+4%",
  },
  {
    title: "Debt Ratio",
    value: "32%",
    icon: TrendingDown,
    trend: "Healthy",
  },
  {
    title: "Next Payment",
    value: "7 May",
    icon: CreditCard,
    trend: "BCA Card",
  },
];

export default function MetricCards() {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <Card
            key={metric.title}
            className="group relative overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted">
                    {metric.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold tracking-tight">
                    {metric.value}
                  </h3>
                </div>

                <div className="rounded-2xl bg-background p-3 text-primary">
                  <Icon size={22} />
                </div>
              </div>

              <div className="text-sm text-muted">
                {metric.trend}
              </div>
            </div>
          </Card>
        );
      })}
    </section>
  );
}