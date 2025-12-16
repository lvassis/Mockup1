import { AlertTriangle, AlertCircle, Info, ChevronRight, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  asset: string;
  timestamp: string;
  correlatedAlerts?: number;
}

interface AlertPanelProps {
  alerts: Alert[];
}

export const AlertPanel = ({ alerts }: AlertPanelProps) => {
  const getSeverityStyles = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return {
          bg: "bg-critical/10 hover:bg-critical/20",
          border: "border-critical/30",
          icon: AlertCircle,
          iconColor: "text-critical",
          pulse: "status-pulse status-pulse-critical",
        };
      case "warning":
        return {
          bg: "bg-warning/10 hover:bg-warning/20",
          border: "border-warning/30",
          icon: AlertTriangle,
          iconColor: "text-warning",
          pulse: "status-pulse status-pulse-warning",
        };
      default:
        return {
          bg: "bg-primary/10 hover:bg-primary/20",
          border: "border-primary/30",
          icon: Info,
          iconColor: "text-primary",
          pulse: "",
        };
    }
  };

  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">
          Gestão de Alertas
        </h2>
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-critical/20 text-critical">
          {alerts.filter((a) => a.severity === "critical").length} Críticos
        </span>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto scrollbar-thin pr-2">
        {alerts.map((alert, index) => {
          const styles = getSeverityStyles(alert.severity);
          const IconComponent = styles.icon;

          return (
            <div
              key={alert.id}
              className={cn(
                "p-4 rounded-xl border cursor-pointer transition-all duration-300",
                styles.bg,
                styles.border,
                "animate-slide-in-right"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("relative mt-0.5", styles.pulse)}>
                  <IconComponent className={cn("w-5 h-5", styles.iconColor)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-foreground truncate">
                      {alert.title}
                    </h3>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {alert.description}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {alert.asset}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {alert.timestamp}
                    </span>
                  </div>
                  {alert.correlatedAlerts && alert.correlatedAlerts > 0 && (
                    <div className="mt-2 px-2 py-1 bg-secondary rounded-md inline-flex items-center gap-1">
                      <span className="text-xs text-muted-foreground">
                        +{alert.correlatedAlerts} alertas correlacionados
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
