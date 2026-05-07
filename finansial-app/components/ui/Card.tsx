import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={clsx(
        `
        rounded-3xl
        border
        border-border/50
        bg-card/80
        backdrop-blur-xl
        shadow-2xl
        shadow-black/10
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-primary/30
      `,
        className
      )}
    >
      {children}
    </div>
  );
}