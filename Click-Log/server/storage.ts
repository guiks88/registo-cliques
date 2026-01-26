import { db } from "./db";
import { clicks, type Click, type InsertClick } from "@shared/schema";
import { desc, gte } from "drizzle-orm";
import { startOfDay } from "date-fns";

export interface IStorage {
  getClicks(): Promise<Click[]>;
  getDailyClicks(): Promise<Click[]>;
  createClick(click: InsertClick): Promise<Click>;
}

export class DatabaseStorage implements IStorage {
  async getClicks(): Promise<Click[]> {
    return await db.select().from(clicks).orderBy(desc(clicks.clickedAt));
  }

  async getDailyClicks(): Promise<Click[]> {
    const today = startOfDay(new Date());
    return await db.select()
      .from(clicks)
      .where(gte(clicks.clickedAt, today))
      .orderBy(desc(clicks.clickedAt));
  }

  async createClick(insertClick: InsertClick): Promise<Click> {
    const [click] = await db.insert(clicks).values(insertClick).returning();
    return click;
  }
}

export const storage = new DatabaseStorage();
