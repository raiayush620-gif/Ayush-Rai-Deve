import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Moon, Zap, Coffee } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export default function Landing() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        {/* Decorative Background Blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm font-medium text-green-400/90">AI-Powered Daily Analysis</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight leading-none">
            Why Am I <br />
            <span className="text-gradient">Tired Today?</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stop guessing. Track your sleep, screen time, and habits to get personalized AI insights into your energy levels.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/analyze" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform duration-200 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Analyze My Energy
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium text-lg hover:bg-white/10 transition-colors flex items-center justify-center">
              View Dashboard
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Moon, title: "Sleep Analysis", desc: "Correlate hours slept with energy spikes." },
          { icon: Zap, title: "AI Insights", desc: "Get smart explanations for your fatigue." },
          { icon: Coffee, title: "Habit Tracking", desc: "Monitor caffeine, water, and breaks." },
          { icon: Activity, title: "Trend History", desc: "Visualize your improvement over time." },
        ].map((feature, i) => (
          <GlassCard key={i} hoverEffect className="flex flex-col items-center text-center p-8 gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 text-white shadow-inner">
              <feature.icon className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.desc}</p>
          </GlassCard>
        ))}
      </section>
    </Layout>
  );
}
