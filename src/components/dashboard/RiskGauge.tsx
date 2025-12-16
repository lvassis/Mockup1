import { useEffect, useState } from "react";

interface RiskGaugeProps {
  value: number;
  label?: string;
}

export const RiskGauge = ({ value, label = "Risco de Perda" }: RiskGaugeProps) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  const getColor = () => {
    if (value <= 30) return { stroke: "hsl(var(--success))", glow: "glow-success", text: "text-success" };
    if (value <= 60) return { stroke: "hsl(var(--warning))", glow: "glow-warning", text: "text-warning" };
    return { stroke: "hsl(var(--critical))", glow: "glow-critical", text: "text-critical" };
  };

  const { stroke, glow, text } = getColor();
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className={`relative w-56 h-56 ${glow} rounded-full`}>
        {/* Background glow effect */}
        <div 
          className="absolute inset-0 rounded-full opacity-20 blur-xl"
          style={{ background: stroke }}
        />
        
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="12"
            className="opacity-30"
          />
          
          {/* Animated progress circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke={stroke}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 10px ${stroke})`,
            }}
          />
          
          {/* Tick marks */}
          {[...Array(20)].map((_, i) => {
            const angle = (i / 20) * 360;
            const isMajor = i % 5 === 0;
            return (
              <line
                key={i}
                x1="100"
                y1={isMajor ? "18" : "22"}
                x2="100"
                y2="28"
                stroke="hsl(var(--muted-foreground))"
                strokeWidth={isMajor ? "2" : "1"}
                opacity={isMajor ? "0.6" : "0.3"}
                transform={`rotate(${angle} 100 100)`}
              />
            );
          })}
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-mono text-5xl font-bold ${text} transition-colors duration-500`}>
            {Math.round(animatedValue)}
          </span>
          <span className="text-muted-foreground text-sm font-medium mt-1">%</span>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <h3 className="text-lg font-semibold text-foreground">{label}</h3>
        <p className={`text-sm font-medium ${text} mt-1`}>
          {value <= 30 ? "Operação Estável" : value <= 60 ? "Atenção Requerida" : "Risco Crítico"}
        </p>
      </div>
    </div>
  );
};
