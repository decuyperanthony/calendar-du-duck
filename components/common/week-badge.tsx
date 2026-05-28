"use client";

import { cn } from "@/lib/utils";
import { useScoped18n } from "@/lib/next-intl";
import { getWeekType, today } from "@/utils";
import { CalendarDays } from "lucide-react";

type WeekBadgeProps = {
  className?: string;
};

export const WeekBadge = ({ className }: WeekBadgeProps) => {
  const t = useScoped18n("common.week");
  const weekType = getWeekType(today);
  const isEven = weekType === "EVEN";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium",
        "border transition-colors",
        isEven
          ? "bg-primary/15 text-primary border-primary/30"
          : "bg-accent/15 text-accent border-accent/30",
        className
      )}
    >
      <CalendarDays className="h-4 w-4" />
      <span>{t("week-label", { type: t(weekType) })}</span>
      <span className="text-white/30">·</span>
      <span className="text-white/60 text-xs italic">
        {t(`${weekType}-detail`)}
      </span>
    </div>
  );
};
