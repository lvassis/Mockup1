import { Lightbulb, ArrowRight, CheckCircle2, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Action {
  id: string;
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  urgency: "immediate" | "soon" | "planned";
  estimatedTime: string;
  expectedOutcome: string;
}

interface PrescriptivePanelProps {
  actions: Action[];
}

export const PrescriptivePanel = ({ actions }: PrescriptivePanelProps) => {
  const getImpactStyles = (impact: Action["impact"]) => {
    switch (impact) {
      case "high":
        return "bg-success/20 text-success";
      case "medium":
        return "bg-warning/20 text-warning";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getUrgencyStyles = (urgency: Action["urgency"]) => {
    switch (urgency) {
      case "immediate":
        return "bg-critical/20 text-critical border-critical/30";
      case "soon":
        return "bg-warning/20 text-warning border-warning/30";
      default:
        return "bg-primary/20 text-primary border-primary/30";
    }
  };

  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-foreground">
          Ações Recomendadas
        </h2>
      </div>

      <div className="space-y-4 max-h-[400px] overflow-y-auto scrollbar-thin pr-2">
        {actions.map((action, index) => (
          <div
            key={action.id}
            className="p-4 rounded-xl bg-gradient-to-br from-secondary/80 to-secondary/40 border border-border/50 animate-fade-in-up group hover:border-primary/30 transition-all duration-300"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {action.title}
              </h3>
              <span
                className={cn(
                  "px-2 py-0.5 text-xs font-medium rounded-full border flex-shrink-0",
                  getUrgencyStyles(action.urgency)
                )}
              >
                {action.urgency === "immediate"
                  ? "Imediato"
                  : action.urgency === "soon"
                  ? "Em Breve"
                  : "Planejado"}
              </span>
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              {action.description}
            </p>

            <div className="flex items-center gap-4 mb-4 text-xs">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-3 h-3" />
                {action.estimatedTime}
              </span>
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full",
                  getImpactStyles(action.impact)
                )}
              >
                Impacto{" "}
                {action.impact === "high"
                  ? "Alto"
                  : action.impact === "medium"
                  ? "Médio"
                  : "Baixo"}
              </span>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-lg bg-success/5 border border-success/20 mb-4">
              <Shield className="w-4 h-4 text-success flex-shrink-0" />
              <p className="text-xs text-success">{action.expectedOutcome}</p>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                className="flex-1 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
              >
                <CheckCircle2 className="w-4 h-4 mr-1" />
                Aplicar Ação
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
              >
                Detalhes
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
