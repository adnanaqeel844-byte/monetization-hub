import { useState } from "react";
import { Code, Trash2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdUnit } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface AdUnitCardProps {
  unit: AdUnit;
  onDelete: (id: string) => void;
}

export const AdUnitCard = ({ unit, onDelete }: AdUnitCardProps) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const integrationCode = `<div data-ad-unit-id="${unit.id}" data-size="${unit.size}"></div>
<script async src="https://monetize.example.com/ad-loader.js"></script>`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(integrationCode);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Integration code copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Failed to copy",
        description: "Please copy manually",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-card border border-border/50 transition-all duration-300 hover:shadow-card-hover animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-card-foreground">{unit.name}</h3>
          <span
            className={cn(
              "text-xs font-medium px-3 py-1 rounded-full mt-2 inline-block",
              unit.status === "Active"
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            )}
          >
            {unit.status}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(unit.id)}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 size={20} />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
        <div>
          <span className="font-semibold text-card-foreground">Size:</span>{" "}
          {unit.size}
        </div>
        <div>
          <span className="font-semibold text-card-foreground">eCPM Goal:</span>{" "}
          ${unit.eCPM_goal.toFixed(2)}
        </div>
        <div className="col-span-2">
          <span className="font-semibold text-card-foreground">Created:</span>{" "}
          {unit.created_at.toLocaleDateString()}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <button
          onClick={() => setShowCode(!showCode)}
          className="flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          <Code size={16} className="mr-2" />
          {showCode ? "Hide Integration Code" : "Show Integration Code"}
        </button>

        {showCode && (
          <div className="mt-3 p-4 bg-secondary rounded-lg text-xs font-mono relative overflow-x-auto animate-scale-in">
            <pre className="whitespace-pre-wrap break-all text-secondary-foreground">
              {integrationCode}
            </pre>
            <Button
              size="sm"
              variant={copied ? "success" : "default"}
              onClick={copyToClipboard}
              className="absolute top-2 right-2"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
