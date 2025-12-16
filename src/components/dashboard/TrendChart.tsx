import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface DataPoint {
  time: string;
  value: number;
  predicted?: number;
}

interface TrendChartProps {
  data: DataPoint[];
  title: string;
  unit: string;
  color?: "primary" | "warning" | "critical" | "success";
}

export const TrendChart = ({ data, title, unit, color = "primary" }: TrendChartProps) => {
  const colorMap = {
    primary: { stroke: "hsl(199, 89%, 48%)", fill: "hsl(199, 89%, 48%)" },
    warning: { stroke: "hsl(38, 92%, 50%)", fill: "hsl(38, 92%, 50%)" },
    critical: { stroke: "hsl(0, 72%, 51%)", fill: "hsl(0, 72%, 51%)" },
    success: { stroke: "hsl(142, 71%, 45%)", fill: "hsl(142, 71%, 45%)" },
  };

  const { stroke, fill } = colorMap[color];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
      
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={fill} stopOpacity={0.3} />
                <stop offset="100%" stopColor={fill} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradient-predicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2} />
                <stop offset="100%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              strokeOpacity={0.5}
              vertical={false}
            />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
              dx={-5}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
              itemStyle={{ color: "hsl(var(--muted-foreground))" }}
            />
            {data[0]?.predicted !== undefined && (
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="hsl(var(--muted-foreground))"
                strokeWidth={1}
                strokeDasharray="5 5"
                fill="url(#gradient-predicted)"
                name="Previsto"
              />
            )}
            <Area
              type="monotone"
              dataKey="value"
              stroke={stroke}
              strokeWidth={2}
              fill={`url(#gradient-${color})`}
              name="Atual"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
