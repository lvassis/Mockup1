import { Header } from "@/components/dashboard/Header";
import { RiskGauge } from "@/components/dashboard/RiskGauge";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { AlertPanel } from "@/components/dashboard/AlertPanel";
import { PredictivePanel } from "@/components/dashboard/PredictivePanel";
import { PrescriptivePanel } from "@/components/dashboard/PrescriptivePanel";
import { AssetHierarchy } from "@/components/dashboard/AssetHierarchy";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { FilterPanel } from "@/components/dashboard/FilterPanel";
import {
  Thermometer,
  Gauge,
  Zap,
  Droplets,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  mockAlerts,
  mockPredictions,
  mockActions,
  mockAssets,
  mockTrendData,
} from "@/data/mockData";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Filters Section */}
        <FilterPanel />

        {/* Top Section - Risk and Key Metrics */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Risk Gauge */}
          <div className="lg:col-span-3 glass-card p-6 flex items-center justify-center">
            <RiskGauge value={72} />
          </div>

          {/* Key Metrics */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            <MetricCard
              title="Temp. Óleo Turbina 02"
              value={86}
              unit="°C"
              icon={Thermometer}
              status="critical"
              trend={{ value: 8.5, isPositive: false }}
            />
            <MetricCard
              title="Vibração Máxima"
              value={3.2}
              unit="mm/s"
              icon={Activity}
              status="warning"
              trend={{ value: 15, isPositive: false }}
            />
            <MetricCard
              title="Pressão de Entrada"
              value={42}
              unit="bar"
              icon={Gauge}
              status="warning"
              trend={{ value: 5.2, isPositive: false }}
            />
            <MetricCard
              title="Eficiência Global"
              value={88}
              unit="%"
              icon={Zap}
              status="normal"
              trend={{ value: 2.1, isPositive: true }}
            />
            <MetricCard
              title="Geração Atual"
              value={85.4}
              unit="MW"
              icon={TrendingUp}
              status="success"
              trend={{ value: 1.8, isPositive: true }}
            />
            <MetricCard
              title="Consumo de Gás"
              value={12.8}
              unit="MMscf/d"
              icon={Droplets}
              status="normal"
            />
          </div>
        </section>

        {/* Main Dashboard Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Alerts Panel */}
          <div className="lg:col-span-4">
            <AlertPanel alerts={mockAlerts} />
          </div>

          {/* Predictive Panel */}
          <div className="lg:col-span-4">
            <PredictivePanel predictions={mockPredictions} />
          </div>

          {/* Prescriptive Panel */}
          <div className="lg:col-span-4">
            <PrescriptivePanel actions={mockActions} />
          </div>
        </section>

        {/* Bottom Section - Charts and Hierarchy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Trend Charts */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <TrendChart
              data={mockTrendData.temperature}
              title="Temperatura Óleo"
              unit="°C"
              color="critical"
            />
            <TrendChart
              data={mockTrendData.vibration}
              title="Vibração"
              unit="mm/s"
              color="warning"
            />
            <TrendChart
              data={mockTrendData.efficiency}
              title="Eficiência"
              unit="%"
              color="success"
            />
          </div>

          {/* Asset Hierarchy */}
          <div className="lg:col-span-4">
            <AssetHierarchy assets={mockAssets} />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
