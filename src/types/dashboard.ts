import { LucideIcon } from "lucide-react";

export interface KPI {
  id: number;
  name: string;
  value: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  description: string;
}

export interface AdUnit {
  id: string;
  name: string;
  size: string;
  eCPM_goal: number;
  status: "Active" | "Paused";
  created_at: Date;
}

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export type ActiveSection = 
  | "dashboard" 
  | "ad_units" 
  | "websites" 
  | "payments" 
  | "insights" 
  | "referral" 
  | "priority" 
  | "help";
