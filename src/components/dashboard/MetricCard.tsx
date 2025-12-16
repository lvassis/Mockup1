import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  status?: "normal" | "warning" | "critical" | "success";
  className?: string;
}

export const MetricCard = ({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  status = "normal",
  className,
}: MetricCardProps) => {
  const statusStyles = {
    normal: "border-border/50",
    warning: "border-warning/50 glow-warning",
    critical: "border-critical/50 glow-critical",
    success: "border-success/50 glow-success",
  };

  const iconStyles = {
    normal: "text-primary bg-primary/10",
    warning: "text-warning bg-warning/10",
    critical: "text-critical bg-critical/10",
    success: "text-success bg-success/10",
  };

  return (
    <div
      className={cn(
        "glass-card p-5 border transition-all duration-300 hover:scale-[1.02] animate-fade-in-up",
        statusStyles[status],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-3xl font-bold font-mono text-foreground">
              {value}
            </span>
            {unit && (
              <span className="text-sm text-muted-foreground">{unit}</span>
            )}
          </div>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn(
                  "text-xs font-medium",
                  trend.isPositive ? "text-success" : "text-critical"
                )}
              >
                {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-muted-foreground">vs. última hora</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-xl", iconStyles[status])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
