import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const clicks = pgTable("clicks", {
  id: serial("id").primaryKey(),
  buttonId: text("button_id").notNull(), // '1', '2', '3', '4'
  clickedAt: timestamp("clicked_at").defaultNow().notNull(),
});

export const insertClickSchema = createInsertSchema(clicks).omit({ 
  id: true, 
  clickedAt: true 
});

export type Click = typeof clicks.$inferSelect;
export type InsertClick = z.infer<typeof insertClickSchema>;
