import { useState } from "react";
import {
  DollarSign,
  Zap,
  Eye,
  Share2,
  Menu,
  Link,
  Lightbulb,
  Star,
  HelpCircle,
  BarChart2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { AdUnitCard } from "@/components/dashboard/AdUnitCard";
import { AddUnitForm } from "@/components/dashboard/AddUnitForm";
import { WalletManager } from "@/components/dashboard/WalletManager";
import { ReferralProgram } from "@/components/dashboard/ReferralProgram";
import { PlaceholderSection } from "@/components/dashboard/PlaceholderSection";
import { ActiveSection, AdUnit, KPI } from "@/types/dashboard";
import { toast } from "@/hooks/use-toast";

const mockKpis: KPI[] = [
  {
    id: 1,
    name: "Total Revenue",
    value: "$1,250.34",
    icon: DollarSign,
    color: "text-success",
    bgColor: "bg-success/10",
    description: "Last 30 days earnings",
  },
  {
    id: 2,
    name: "eCPM",
    value: "$4.21",
    icon: Zap,
    color: "text-warning",
    bgColor: "bg-warning/10",
    description: "Effective Cost Per Mille",
  },
  {
    id: 3,
    name: "Impressions",
    value: "297,058",
    icon: Eye,
    color: "text-primary",
    bgColor: "bg-primary/10",
    description: "Ads shown to users",
  },
  {
    id: 4,
    name: "Affiliate Commission",
    value: "$52.90",
    icon: Share2,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    description: "Total earnings from referrals",
  },
];

const initialAdUnits: AdUnit[] = [
  {
    id: "unit_1",
    name: "Homepage Banner",
    size: "728x90",
    eCPM_goal: 5.0,
    status: "Active",
    created_at: new Date("2024-01-15"),
  },
  {
    id: "unit_2",
    name: "Sidebar Rectangle",
    size: "300x250",
    eCPM_goal: 3.5,
    status: "Active",
    created_at: new Date("2024-02-20"),
  },
];

const Index = () => {
  const [activeSection, setActiveSection] = useState<ActiveSection>("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [adUnits, setAdUnits] = useState<AdUnit[]>(initialAdUnits);
  const [walletBalance, setWalletBalance] = useState(1250.34);

  const handleDeleteUnit = (id: string) => {
    const unit = adUnits.find((u) => u.id === id);
    setAdUnits((prev) => prev.filter((u) => u.id !== id));
    toast({
      title: "Ad Unit Deleted",
      description: `"${unit?.name}" has been removed.`,
    });
  };

  const handleAddUnit = (unit: AdUnit) => {
    setAdUnits((prev) => [...prev, unit]);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <section className="space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center">
                <BarChart2 className="mr-3 text-primary" size={28} />
                Performance Overview
              </h2>
              <p className="text-muted-foreground">
                Your key metrics at a glance
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockKpis.map((kpi, index) => (
                <MetricCard key={kpi.id} kpi={kpi} index={index} />
              ))}
            </div>
          </section>
        );

      case "ad_units":
        return (
          <section className="space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-foreground mb-2">
                Ad Units
              </h2>
              <p className="text-muted-foreground">
                Manage your advertising inventory
              </p>
            </div>

            {adUnits.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {adUnits.map((unit) => (
                  <AdUnitCard
                    key={unit.id}
                    unit={unit}
                    onDelete={handleDeleteUnit}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-card p-8 rounded-xl border border-border text-center">
                <p className="text-muted-foreground">
                  No ad units yet. Create your first one below!
                </p>
              </div>
            )}

            <AddUnitForm onAddUnit={handleAddUnit} />
          </section>
        );

      case "payments":
        return (
          <section className="space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-foreground mb-2">
                Payments
              </h2>
              <p className="text-muted-foreground">
                Manage your wallet and transactions
              </p>
            </div>
            <WalletManager
              balance={walletBalance}
              onBalanceChange={setWalletBalance}
            />
          </section>
        );

      case "referral":
        return (
          <section className="space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-foreground mb-2">
                Referral Program
              </h2>
              <p className="text-muted-foreground">
                Earn commissions by inviting publishers
              </p>
            </div>
            <ReferralProgram />
          </section>
        );

      case "websites":
        return (
          <PlaceholderSection
            icon={Link}
            title="Websites & Direct Link"
            description="Manage your verified websites and configure direct link monetization options. This section is coming soon!"
            color="text-primary"
          />
        );

      case "insights":
        return (
          <PlaceholderSection
            icon={Lightbulb}
            title="Insights"
            description="Get AI-powered recommendations to optimize your ad performance and maximize revenue. Coming soon!"
            color="text-warning"
          />
        );

      case "priority":
        return (
          <PlaceholderSection
            icon={Star}
            title="Priority Program"
            description="Join our premium publisher program for priority support, higher fill rates, and exclusive ad opportunities."
            color="text-yellow-500"
          />
        );

      case "help":
        return (
          <PlaceholderSection
            icon={HelpCircle}
            title="Help Center"
            description="Find answers to common questions, documentation, and contact our support team for assistance."
            color="text-muted-foreground"
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen">
        {/* Mobile Header */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border p-4 lg:hidden">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Zap size={16} className="text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">MonetizeHub</span>
            </div>
            <div className="w-10" /> {/* Spacer for centering */}
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 lg:p-8">{renderContent()}</div>
      </main>
    </div>
  );
};

export default Index;
