import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Server,
  Cpu,
  Gauge,
  Thermometer,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Asset {
  id: string;
  name: string;
  type: "platform" | "unit" | "turbine" | "sensor";
  status: "healthy" | "warning" | "critical";
  alertCount: number;
  children?: Asset[];
}

interface AssetNodeProps {
  asset: Asset;
  level: number;
}

const AssetNode = ({ asset, level }: AssetNodeProps) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);

  const getIcon = () => {
    switch (asset.type) {
      case "platform":
        return Server;
      case "unit":
        return Cpu;
      case "turbine":
        return Gauge;
      default:
        return Thermometer;
    }
  };

  const getStatusStyles = () => {
    switch (asset.status) {
      case "healthy":
        return { dot: "bg-success", icon: CheckCircle2, color: "text-success" };
      case "warning":
        return { dot: "bg-warning", icon: AlertTriangle, color: "text-warning" };
      case "critical":
        return { dot: "bg-critical animate-pulse", icon: AlertTriangle, color: "text-critical" };
    }
  };

  const Icon = getIcon();
  const statusStyles = getStatusStyles();
  const StatusIcon = statusStyles.icon;

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: `${level * 0.05}s` }}>
      <div
        className={cn(
          "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200",
          "hover:bg-secondary/50",
          asset.children && "pr-4"
        )}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => asset.children && setIsExpanded(!isExpanded)}
      >
        {asset.children ? (
          <button className="p-0.5 hover:bg-muted rounded transition-colors">
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        ) : (
          <span className="w-5" />
        )}

        <div className={cn("p-1.5 rounded-lg", `bg-${asset.status === 'healthy' ? 'success' : asset.status === 'warning' ? 'warning' : 'critical'}/10`)}>
          <Icon className={cn("w-4 h-4", statusStyles.color)} />
        </div>

        <span className="flex-1 text-sm font-medium text-foreground">
          {asset.name}
        </span>

        <div className="flex items-center gap-2">
          {asset.alertCount > 0 && (
            <span
              className={cn(
                "px-2 py-0.5 text-xs font-medium rounded-full",
                asset.status === "critical"
                  ? "bg-critical/20 text-critical"
                  : "bg-warning/20 text-warning"
              )}
            >
              {asset.alertCount}
            </span>
          )}
          <div className={cn("w-2 h-2 rounded-full", statusStyles.dot)} />
        </div>
      </div>

      {isExpanded && asset.children && (
        <div className="border-l border-border/50 ml-6">
          {asset.children.map((child) => (
            <AssetNode key={child.id} asset={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

interface AssetHierarchyProps {
  assets: Asset[];
}

export const AssetHierarchy = ({ assets }: AssetHierarchyProps) => {
  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">
          Hierarquia de Ativos
        </h2>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-muted-foreground">Saudável</span>
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-warning" />
            <span className="text-muted-foreground">Atenção</span>
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-critical" />
            <span className="text-muted-foreground">Crítico</span>
          </span>
        </div>
      </div>

      <div className="max-h-[350px] overflow-y-auto scrollbar-thin">
        {assets.map((asset) => (
          <AssetNode key={asset.id} asset={asset} level={0} />
        ))}
      </div>
    </div>
  );
};
