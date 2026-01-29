import { pgTable, text, serial, integer, jsonb, date, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").unique(), // For Replit Auth (optional, but good to have)
  username: text("username").unique(), // For Replit Auth
  createdAt: timestamp("created_at").defaultNow(),
});

export const dailyLogs = pgTable("daily_logs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(), // Foreign key to users
  date: date("date").notNull(), // YYYY-MM-DD
  
  // Inputs
  sleepHours: integer("sleep_hours").notNull(), // in hours
  sleepQuality: integer("sleep_quality").notNull(), // 1-10
  screenTime: integer("screen_time").notNull(), // in minutes
  workHours: integer("work_hours").notNull(), // in minutes
  breakFrequency: text("break_frequency").notNull(), // 'rarely', 'sometimes', 'often'
  waterIntake: integer("water_intake").notNull(), // cups
  stressLevel: integer("stress_level").notNull(), // 1-10
  
  // Outputs (Calculated / AI)
  energyScore: integer("energy_score").notNull(), // 0-100
  energyDrainBreakdown: jsonb("energy_drain_breakdown").notNull(), // { "Sleep": 40, "Stress": 20 }
  aiAnalysis: text("ai_analysis").notNull(), // Full explanation
  actionableTips: jsonb("actionable_tips").notNull(), // Array of strings ["Tip 1", "Tip 2"]
  
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertDailyLogSchema = createInsertSchema(dailyLogs).omit({ 
  id: true, 
  userId: true, 
  createdAt: true,
  energyScore: true,
  energyDrainBreakdown: true,
  aiAnalysis: true,
  actionableTips: true 
});

// === EXPLICIT API TYPES ===

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type DailyLog = typeof dailyLogs.$inferSelect;
export type InsertDailyLog = z.infer<typeof insertDailyLogSchema>;

// Input for analysis
export type AnalyzeEnergyRequest = InsertDailyLog;

// Response for analysis
export type AnalyzeEnergyResponse = DailyLog;

// History response
export type HistoryResponse = DailyLog[];

export * from "./models/chat";
