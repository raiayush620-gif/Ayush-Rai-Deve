import { useState } from "react";
import { Layout } from "@/components/layout";
import { GlassCard } from "@/components/ui/glass-card";
import { useAnalyzeEnergy } from "@/hooks/use-logs";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Moon, Sun, Smartphone, Coffee, Brain, Clock } from "lucide-react";
import { useLocation } from "wouter";
import * as Slider from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

const CustomSlider = ({ value, max, onChange, step = 1 }: { value: number, max: number, onChange: (val: number) => void, step?: number }) => (
  <Slider.Root
    className="relative flex items-center select-none touch-none w-full h-5"
    defaultValue={[value]}
    max={max}
    step={step}
    onValueChange={(val) => onChange(val[0])}
  >
    <Slider.Track className="bg-white/10 relative grow rounded-full h-[3px]">
      <Slider.Range className="absolute bg-primary rounded-full h-full" />
    </Slider.Track>
    <Slider.Thumb
      className="block w-5 h-5 bg-white rounded-full shadow-lg border-2 border-primary hover:scale-110 focus:outline-none transition-transform"
      aria-label="Volume"
    />
  </Slider.Root>
);

export default function Analyze() {
  const [, setLocation] = useLocation();
  const mutation = useAnalyzeEnergy();
  
  const [formData, setFormData] = useState({
    sleepHours: 7,
    sleepQuality: 5,
    screenTime: 120,
    workHours: 480, // minutes
    breakFrequency: "sometimes" as const,
    waterIntake: 4,
    stressLevel: 5,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync({
        ...formData,
        date: new Date().toISOString().split("T")[0],
      });
      setLocation("/dashboard");
    } catch (error) {
      // Error handled in hook
    }
  };

  if (mutation.isPending) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
            <Loader2 className="w-16 h-16 text-primary animate-spin relative z-10" />
          </div>
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-display font-bold"
          >
            Analyzing your biometrics...
          </motion.h2>
          <p className="text-muted-foreground text-center max-w-md">
            Our AI is crunching the numbers to find out exactly why you're feeling this way.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Daily Check-in</h1>
          <p className="text-muted-foreground">Be honest. Accurate data leads to better insights.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <GlassCard className="space-y-8">
            {/* Sleep Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                  <Moon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold">Sleep</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium">Hours Slept</label>
                    <span className="text-sm text-primary font-bold">{formData.sleepHours}h</span>
                  </div>
                  <CustomSlider 
                    value={formData.sleepHours} 
                    max={12} 
                    onChange={(v) => setFormData(prev => ({ ...prev, sleepHours: v }))} 
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium">Quality (1-10)</label>
                    <span className="text-sm text-primary font-bold">{formData.sleepQuality}/10</span>
                  </div>
                  <CustomSlider 
                    value={formData.sleepQuality} 
                    max={10} 
                    onChange={(v) => setFormData(prev => ({ ...prev, sleepQuality: v }))} 
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-white/5" />

            {/* Activity Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                  <Sun className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold">Daytime Activity</h3>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-muted-foreground" /> Screen Time (mins)
                    </label>
                    <span className="text-sm text-primary font-bold">{formData.screenTime}m</span>
                  </div>
                  <CustomSlider 
                    value={formData.screenTime} 
                    max={600} 
                    step={10}
                    onChange={(v) => setFormData(prev => ({ ...prev, screenTime: v }))} 
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" /> Work Hours (mins)
                    </label>
                    <span className="text-sm text-primary font-bold">{formData.workHours}m</span>
                  </div>
                  <CustomSlider 
                    value={formData.workHours} 
                    max={720} 
                    step={30}
                    onChange={(v) => setFormData(prev => ({ ...prev, workHours: v }))} 
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-white/5" />

            {/* Health Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Brain className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold">Body & Mind</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-muted-foreground" /> Water (cups)
                    </label>
                    <span className="text-sm text-primary font-bold">{formData.waterIntake}</span>
                  </div>
                  <CustomSlider 
                    value={formData.waterIntake} 
                    max={12} 
                    onChange={(v) => setFormData(prev => ({ ...prev, waterIntake: v }))} 
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium">Stress Level (1-10)</label>
                    <span className="text-sm text-primary font-bold">{formData.stressLevel}/10</span>
                  </div>
                  <CustomSlider 
                    value={formData.stressLevel} 
                    max={10} 
                    onChange={(v) => setFormData(prev => ({ ...prev, stressLevel: v }))} 
                  />
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <label className="text-sm font-medium block">Break Frequency</label>
                <div className="grid grid-cols-3 gap-3">
                  {["rarely", "sometimes", "often"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, breakFrequency: opt as any }))}
                      className={cn(
                        "py-2 px-4 rounded-xl text-sm capitalize transition-all border",
                        formData.breakFrequency === opt
                          ? "bg-primary text-white border-primary shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                          : "bg-white/5 text-muted-foreground border-white/5 hover:bg-white/10"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>

          <button
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Analyze My Energy
          </button>
        </form>
      </div>
    </Layout>
  );
}
