import {
  LayoutDashboard,
  Code,
  Link,
  CreditCard,
  Lightbulb,
  Share2,
  Star,
  HelpCircle,
  X,
  Zap,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ActiveSection, NavItem } from "@/types/dashboard";
import { useAuth } from "@/hooks/useAuth";

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "ad_units", label: "Ad Units", icon: Code },
  { id: "websites", label: "Websites & Direct Link", icon: Link },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "insights", label: "Insights", icon: Lightbulb },
  { id: "referral", label: "Referral Program", icon: Share2 },
  { id: "priority", label: "Priority Program", icon: Star },
  { id: "help", label: "Help Center", icon: HelpCircle },
];

interface SidebarProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar = ({
  activeSection,
  onSectionChange,
  isMobileOpen,
  onMobileClose,
}: SidebarProps) => {
  const { user, signOut } = useAuth();

  const handleNavClick = (id: string) => {
    onSectionChange(id as ActiveSection);
    onMobileClose();
  };

  const handleSignOut = async () => {
    await signOut();
  };

  // Get display name from user metadata or fallback to email
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'User';
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-card border-r border-border z-50",
          "flex flex-col transition-transform duration-300 ease-in-out",
          "lg:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <Zap size={22} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-card-foreground">
                MonetizeHub
              </h1>
              <p className="text-xs text-muted-foreground">Publisher Dashboard</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMobileClose}
          >
            <X size={20} />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <Button
                key={item.id}
                variant={isActive ? "navActive" : "nav"}
                size="nav"
                onClick={() => handleNavClick(item.id)}
                className="group"
              >
                <Icon
                  size={20}
                  className={cn(
                    "transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
                <span className="flex-1 text-left">{item.label}</span>
              </Button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-border space-y-3">
          <div className="p-4 bg-secondary rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{initials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-card-foreground truncate">
                  {displayName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user?.email}
                </p>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-destructive"
            onClick={handleSignOut}
          >
            <LogOut size={18} className="mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>
    </>
  );
};
