interface BadgeProps {
  status: "healthy" | "warning" | "danger";
  label: string;
}

export default function Badge({
  status,
  label,
}: BadgeProps) {
  const styles = {
    healthy:
      "bg-emerald-500/20 text-emerald-400",
    warning:
      "bg-amber-500/20 text-amber-400",
    danger:
      "bg-red-500/20 text-red-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${styles[status]}`}
    >
      {label}
    </span>
  );
}