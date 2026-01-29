import { Link, useLocation } from "wouter";
import { useUser } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Battery, BarChart2, Home, User as UserIcon } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { data: user } = useUser();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/analyze", label: "Analyze", icon: Battery },
    { href: "/dashboard", label: "Results", icon: BarChart2 },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Battery className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">EnergyAnalyzer</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href} className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2",
                  isActive 
                    ? "bg-white/10 text-white shadow-inner" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                )}>
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                <UserIcon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{user.username || "User"}</span>
              </div>
            ) : (
              <Link href="/analyze" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24 px-4 pb-12 sm:px-6 lg:px-8 relative z-0">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>

      <footer className="border-t border-white/5 py-8 mt-auto bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4 text-sm text-muted-foreground">
          <Link href="/">
            <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
              Back to Home
            </button>
          </Link>
          <p>&copy; {new Date().getFullYear()} EnergyAnalyzer. AI-Powered Health Insights.</p>
          <p className="text-xs opacity-50">Developed by Ayush Rai</p>
        </div>
      </footer>
    </div>
  );
}
