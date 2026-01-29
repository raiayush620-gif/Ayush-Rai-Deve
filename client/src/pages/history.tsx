import { Layout } from "@/components/layout";
import { useHistory } from "@/hooks/use-logs";
import { GlassCard } from "@/components/ui/glass-card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { format, parseISO } from "date-fns";
import { Loader2 } from "lucide-react";

export default function History() {
  const { data: logs, isLoading } = useHistory();

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  const chartData = logs?.slice().reverse().map(log => ({
    date: format(parseISO(log.date as unknown as string), 'MMM d'),
    score: log.energyScore
  })) || [];

  return (
    <Layout>
      <div className="py-8 space-y-8">
        <header>
          <h1 className="text-3xl font-display font-bold">Energy History</h1>
          <p className="text-muted-foreground mt-2">Track your trends over time.</p>
        </header>

        <GlassCard className="h-[400px] w-full p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                domain={[0, 100]}
              />
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#7c3aed" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorScore)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <div className="space-y-4">
          <h2 className="text-xl font-bold">Recent Logs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {logs?.map((log) => (
              <GlassCard key={log.id} hoverEffect className="flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">
                    {format(parseISO(log.date as unknown as string), 'EEEE, MMM d')}
                  </span>
                  <div className={`px-2 py-1 rounded-md text-xs font-bold ${
                    log.energyScore > 70 ? 'bg-emerald-500/20 text-emerald-400' :
                    log.energyScore > 40 ? 'bg-amber-500/20 text-amber-400' :
                    'bg-rose-500/20 text-rose-400'
                  }`}>
                    {log.energyScore} Score
                  </div>
                </div>
                <p className="text-sm line-clamp-2 text-foreground/80 mt-1">
                  {log.aiAnalysis}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
