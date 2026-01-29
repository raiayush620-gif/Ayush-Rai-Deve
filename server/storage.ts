import { db } from "./db";
import { users, dailyLogs, type InsertUser, type User, type InsertDailyLog, type DailyLog } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Logs
  createDailyLog(log: InsertDailyLog & { 
    userId: number, 
    energyScore: number, 
    energyDrainBreakdown: any, 
    aiAnalysis: string, 
    actionableTips: any 
  }): Promise<DailyLog>;
  
  getDailyLogs(userId: number): Promise<DailyLog[]>;
  getLatestDailyLog(userId: number): Promise<DailyLog | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Log operations
  async createDailyLog(log: InsertDailyLog & { 
    userId: number, 
    energyScore: number, 
    energyDrainBreakdown: any, 
    aiAnalysis: string, 
    actionableTips: any 
  }): Promise<DailyLog> {
    const [newLog] = await db.insert(dailyLogs).values(log).returning();
    return newLog;
  }

  async getDailyLogs(userId: number): Promise<DailyLog[]> {
    return await db.select()
      .from(dailyLogs)
      .where(eq(dailyLogs.userId, userId))
      .orderBy(desc(dailyLogs.date));
  }
  
  async getLatestDailyLog(userId: number): Promise<DailyLog | undefined> {
    const [log] = await db.select()
      .from(dailyLogs)
      .where(eq(dailyLogs.userId, userId))
      .orderBy(desc(dailyLogs.date))
      .limit(1);
    return log;
  }
}

export const storage = new DatabaseStorage();
