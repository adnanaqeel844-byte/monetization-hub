import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlaceholderSectionProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: string;
}

export const PlaceholderSection = ({
  icon: Icon,
  title,
  description,
  color = "text-primary",
}: PlaceholderSectionProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] bg-card rounded-xl border border-border p-8 text-center animate-fade-in">
      <div className={cn("p-4 rounded-2xl bg-primary/10 mb-6", color.replace("text-", "bg-").replace("500", "100"))}>
        <Icon size={48} className={color} />
      </div>
      <h2 className="text-2xl font-bold text-card-foreground mb-2">{title}</h2>
      <p className="text-muted-foreground max-w-md">{description}</p>
    </div>
  );
};
