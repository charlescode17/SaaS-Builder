import React from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Crown,
  Sparkles,
  Menu,
  X
} from "lucide-react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isLoading } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    window.location.href = "/api/login";
    return null;
  }

  const navItems = [
    { href: "/dashboard", label: "Studio", icon: LayoutDashboard },
    { href: "/gallery", label: "Gallery", icon: ImageIcon },
    { href: "/settings", label: "Brand Kit", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 glass-panel border-r border-white/5 flex flex-col transition-transform duration-300
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static
      `}>
        <div className="p-6 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-xl tracking-tight">PRISM PRO</span>
          </Link>
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? "bg-white/10 text-white shadow-sm border border-white/10" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <div className="glass-card p-4 rounded-xl mb-4 text-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Plan</span>
              <span className="text-primary font-semibold flex items-center gap-1">
                <Crown className="w-3 h-3" /> Free
              </span>
            </div>
            <div className="w-full bg-black/50 rounded-full h-2 mb-1">
              <div className="bg-gradient-gold h-2 rounded-full" style={{ width: '66%' }}></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">2 / 3 generations used</p>
            <Link href="/settings" className="mt-3 block w-full py-2 text-center rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors">
              Upgrade to Pro
            </Link>
          </div>

          <button 
            onClick={() => logout()}
            className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="h-16 border-b border-white/5 glass-panel flex items-center justify-between px-6 sticky top-0 z-30">
          <button className="md:hidden p-2 -ml-2 text-muted-foreground hover:text-white" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="ml-auto flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-prism p-[2px]">
                <div className="w-full h-full bg-card rounded-full overflow-hidden border-2 border-transparent">
                  {user.profileImageUrl ? (
                    <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-card flex items-center justify-center text-white font-bold">
                      {user.firstName?.[0] || 'U'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-6xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
