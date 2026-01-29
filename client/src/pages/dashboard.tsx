import { Layout } from "@/components/layout";
import { useLatestLog } from "@/hooks/use-logs";
import { GlassCard } from "@/components/ui/glass-card";
import { CircularProgress } from "@/components/circular-progress";
import { motion } from "framer-motion";
import { ArrowRight, Lightbulb, TrendingDown, Info, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: log, isLoading, isError } = useLatestLog();

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  if (isError || !log) {
    return (
      <Layout>
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center space-y-4">
          <div className="p-4 rounded-full bg-white/5">
            <Info className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold">No Data Found</h2>
          <p className="text-muted-foreground">Submit your first check-in to see results.</p>
          <Link href="/analyze" className="px-6 py-2 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors">
            Start Analysis
          </Link>
        </div>
      </Layout>
    );
  }

  // Transform breakdown for chart
  const drainData = Object.entries(log.energyDrainBreakdown as Record<string, number>).map(([name, value]) => ({
    name,
    value,
  }));

  const tips = log.actionableTips as string[];

  return (
    <Layout>
      <div className="py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Today's Insights</h1>
            <p className="text-muted-foreground flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4" /> {new Date(log.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Link href="/history" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1">
            View History <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Score Card */}
          <GlassCard className="lg:col-span-1 flex flex-col items-center justify-center min-h-[300px]">
            <CircularProgress value={log.energyScore} size={220} />
          </GlassCard>

          {/* AI Analysis */}
          <GlassCard className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Lightbulb className="w-5 h-5" />
              <h3 className="font-bold text-lg">Why You're Tired</h3>
            </div>
            <p className="text-lg leading-relaxed text-foreground/90">
              {log.aiAnalysis}
            </p>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Energy Drains Chart */}
          <GlassCard className="min-h-[350px]">
            <div className="flex items-center gap-2 mb-6">
              <TrendingDown className="w-5 h-5 text-rose-400" />
              <h3 className="font-bold text-lg">Top Energy Drains</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={drainData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={80} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {drainData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#fb7185' : '#818cf8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Actionable Tips */}
          <GlassCard>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">Fix It Today</h3>
            </div>
            <ul className="space-y-4">
              {tips.map((tip, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-foreground/90">{tip}</p>
                </motion.li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </Layout>
  );
}
