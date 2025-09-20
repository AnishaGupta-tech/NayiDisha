import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  education: text("education").notNull(),
  skills: text("skills").notNull(),
  location: text("location"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const opportunities = pgTable("opportunities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // "tiffin", "tutoring", "tailoring", etc.
  location: text("location").notNull(),
  payment: text("payment").notNull(),
  distance: text("distance").notNull(),
  isVerified: integer("is_verified").default(1),
  createdAt: timestamp("created_at").defaultNow(),
});

export const careerSuggestions = pgTable("career_suggestions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  careerType: text("career_type").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  income: text("income").notNull(),
  workHours: text("work_hours").notNull(),
  requirements: text("requirements").notNull(),
  icon: text("icon").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const resources = pgTable("resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  careerType: text("career_type").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // "video", "download", "guide", "tool"
  url: text("url"),
  icon: text("icon").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertOpportunitySchema = createInsertSchema(opportunities).omit({
  id: true,
  createdAt: true,
});

export const insertCareerSuggestionSchema = createInsertSchema(careerSuggestions).omit({
  id: true,
  createdAt: true,
});

export const insertResourceSchema = createInsertSchema(resources).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertOpportunity = z.infer<typeof insertOpportunitySchema>;
export type Opportunity = typeof opportunities.$inferSelect;
export type InsertCareerSuggestion = z.infer<typeof insertCareerSuggestionSchema>;
export type CareerSuggestion = typeof careerSuggestions.$inferSelect;
export type InsertResource = z.infer<typeof insertResourceSchema>;
export type Resource = typeof resources.$inferSelect;
