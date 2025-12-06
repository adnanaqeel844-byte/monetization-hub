import { useState } from "react";
import { PlusCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AdUnit } from "@/types/dashboard";
import { toast } from "@/hooks/use-toast";

interface AddUnitFormProps {
  onAddUnit: (unit: AdUnit) => void;
}

const AD_SIZES = [
  { value: "300x250", label: "300x250 (Medium Rectangle)" },
  { value: "728x90", label: "728x90 (Leaderboard)" },
  { value: "320x50", label: "320x50 (Mobile Banner)" },
  { value: "160x600", label: "160x600 (Skyscraper)" },
];

export const AddUnitForm = ({ onAddUnit }: AddUnitFormProps) => {
  const [name, setName] = useState("");
  const [size, setSize] = useState("300x250");
  const [eCPMGoal, setECPMGoal] = useState("5.00");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !size) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newUnit: AdUnit = {
      id: `unit_${Date.now()}`,
      name,
      size,
      eCPM_goal: parseFloat(eCPMGoal),
      status: "Active",
      created_at: new Date(),
    };

    onAddUnit(newUnit);
    setName("");
    setSize("300x250");
    setECPMGoal("5.00");
    setIsSubmitting(false);

    toast({
      title: "Ad Unit Created",
      description: `"${name}" has been added successfully.`,
    });
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-card border border-primary/20 animate-fade-in">
      <h2 className="text-2xl font-extrabold text-primary mb-6 flex items-center">
        <PlusCircle className="mr-3" size={24} />
        Create New Ad Unit
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="name">Unit Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g., Homepage Footer"
            className="mt-1.5"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="size">Size</Label>
            <Select value={size} onValueChange={setSize}>
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AD_SIZES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="ecpm">eCPM Goal ($)</Label>
            <Input
              id="ecpm"
              type="number"
              value={eCPMGoal}
              onChange={(e) => setECPMGoal(e.target.value)}
              min="0.01"
              step="0.01"
              required
              className="mt-1.5"
            />
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <PlusCircle size={20} />
          )}
          {isSubmitting ? "Creating..." : "Add Unit"}
        </Button>
      </form>
    </div>
  );
};
