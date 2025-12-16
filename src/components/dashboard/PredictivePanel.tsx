import { TrendingUp, Brain, Target, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface Prediction {
  id: string;
  type: string;
  probability: number;
  timeframe: string;
  confidence: "high" | "medium" | "low";
  factors: string[];
}

interface PredictivePanelProps {
  predictions: Prediction[];
}

export const PredictivePanel = ({ predictions }: PredictivePanelProps) => {
  const getConfidenceStyles = (confidence: Prediction["confidence"]) => {
    switch (confidence) {
      case "high":
        return "bg-success/20 text-success border-success/30";
      case "medium":
        return "bg-warning/20 text-warning border-warning/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getRiskColor = (probability: number) => {
    if (probability <= 30) return "text-success";
    if (probability <= 60) return "text-warning";
    return "text-critical";
  };

  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">
          PredProd
        </h2>
      </div>

      <div className="space-y-4">
        {predictions.map((prediction, index) => (
          <div
            key={prediction.id}
            className="p-4 rounded-xl bg-secondary/50 border border-border/50 animate-fade-in-up"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                <span className="font-medium text-foreground">
                  {prediction.type}
                </span>
              </div>
              <span
                className={cn(
                  "px-2 py-0.5 text-xs font-medium rounded-full border",
                  getConfidenceStyles(prediction.confidence)
                )}
              >
                {prediction.confidence === "high"
                  ? "Alta Confiança"
                  : prediction.confidence === "medium"
                  ? "Média Confiança"
                  : "Baixa Confiança"}
              </span>
            </div>

            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span
                    className={cn(
                      "text-2xl font-bold font-mono",
                      getRiskColor(prediction.probability)
                    )}
                  >
                    {prediction.probability}%
                  </span>
                  <span className="text-sm text-muted-foreground">
                    probabilidade
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      prediction.probability <= 30
                        ? "bg-success"
                        : prediction.probability <= 60
                        ? "bg-warning"
                        : "bg-critical"
                    )}
                    style={{ width: `${prediction.probability}%` }}
                  />
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-muted-foreground">Previsão em</span>
                <p className="font-mono text-sm text-foreground">
                  {prediction.timeframe}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-border/50">
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                <Zap className="w-3 h-3" /> Fatores Contribuintes
              </p>
              <div className="flex flex-wrap gap-2">
                {prediction.factors.map((factor, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-muted rounded-md text-muted-foreground"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
