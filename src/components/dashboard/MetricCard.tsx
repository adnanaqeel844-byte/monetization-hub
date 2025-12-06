import { KPI } from "@/types/dashboard";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  kpi: KPI;
  index?: number;
}

export const MetricCard = ({ kpi, index = 0 }: MetricCardProps) => {
  const Icon = kpi.icon;
  
  return (
    <div 
      className={cn(
        "bg-card p-6 rounded-xl shadow-card border border-border/50",
        "transform hover:scale-[1.02] hover:shadow-card-hover transition-all duration-300",
        "animate-fade-in"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            {kpi.name}
          </p>
          <p className="text-3xl font-extrabold text-card-foreground mt-2">
            {kpi.value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {kpi.description}
          </p>
        </div>
        <div className={cn("p-3 rounded-xl", kpi.bgColor)}>
          <Icon size={24} className={kpi.color} />
        </div>
      </div>
    </div>
  );
};
