import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({ 
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY || "dummy", 
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL 
});

// Mock auth middleware - updated to always provide a "global" user
const requireAuth = async (req: any, res: any, next: any) => {
  // For simplicity and to bypass login issues, we'll use a single global user
  let user = await storage.getUserByUsername('global_user');
  if (!user) {
    user = await storage.createUser({ 
      username: 'global_user', 
      email: 'global@energyanalyzer.com' 
    });
  }
  req.user = user;
  return next();
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.auth.me.path, requireAuth, (req: any, res) => {
    res.json(req.user || null);
  });

  app.post(api.logs.create.path, requireAuth, async (req: any, res) => {
    try {
      const input = api.logs.create.input.parse(req.body);
      
      // 1. Calculate base stats locally (optional, but good for immediate feedback)
      // 2. Call OpenAI for "Energy Reasoning"
      
      const prompt = `
        Analyze the following daily energy stats for a user:
        - Sleep: ${input.sleepHours} hours (Quality: ${input.sleepQuality}/10)
        - Screen Time: ${input.screenTime} minutes
        - Work Hours: ${input.workHours} minutes
        - Break Frequency: ${input.breakFrequency}
        - Water Intake: ${input.waterIntake} cups
        - Stress Level: ${input.stressLevel}/10
        
        Task:
        1. Calculate an estimated "Energy Score" (0-100) based on these factors.
        2. Identify the top 3 "Energy Drains" with rough percentage contribution to tiredness.
        3. Explain "Why Am I Tired?" in 2-3 sentences.
        4. Provide 3 specific, actionable tips to fix this today.
        
        Output JSON format:
        {
          "energyScore": number,
          "energyDrainBreakdown": { "Sleep": 30, "Screen Time": 20, ... },
          "aiAnalysis": "string",
          "actionableTips": ["string", "string", "string"]
        }
      `;

      const completion = await openai.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "gpt-4o",
        response_format: { type: "json_object" },
      });

      const aiResult = JSON.parse(completion.choices[0].message.content || "{}");

      // Save to DB
      const log = await storage.createDailyLog({
        ...input,
        userId: req.user.id,
        date: new Date().toISOString().split('T')[0], // Today
        energyScore: aiResult.energyScore || 50,
        energyDrainBreakdown: aiResult.energyDrainBreakdown || {},
        aiAnalysis: aiResult.aiAnalysis || "Could not analyze.",
        actionableTips: aiResult.actionableTips || [],
      });

      res.status(201).json(log);
    } catch (err) {
      console.error("Analysis Error:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to analyze data" });
    }
  });

  app.get(api.logs.list.path, requireAuth, async (req: any, res) => {
    const logs = await storage.getDailyLogs(req.user.id);
    res.json(logs);
  });

  app.get(api.logs.getLatest.path, requireAuth, async (req: any, res) => {
    const log = await storage.getLatestDailyLog(req.user.id);
    res.json(log || {});
  });

  return httpServer;
}
