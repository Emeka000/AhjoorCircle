import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  address: text("address").notNull().unique(), // Starknet address
  username: text("username"),
  balance: decimal("balance", { precision: 18, scale: 2 }).default("0"), // USD balance
  createdAt: timestamp("created_at").defaultNow(),
});

export const circles = pgTable("circles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  contributionAmount: decimal("contribution_amount", { precision: 18, scale: 2 }).notNull(), // Amount in USD
  currency: text("currency").notNull().default("USDC"), // 'USDC' or 'USDT'
  frequency: text("frequency").notNull(), // 'weekly', 'monthly', 'bi-weekly'
  maxMembers: integer("max_members").notNull(),
  currentMembers: integer("current_members").default(0),
  currentRound: integer("current_round").default(1),
  totalRounds: integer("total_rounds"),
  isActive: boolean("is_active").default(true),
  isPublic: boolean("is_public").default(true),
  creatorId: varchar("creator_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  nextPayoutDate: timestamp("next_payout_date"),
});

export const circleMembers = pgTable("circle_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  circleId: varchar("circle_id").references(() => circles.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  position: integer("position").notNull(),
  hasReceived: boolean("has_received").default(false),
  joinedAt: timestamp("joined_at").defaultNow(),
});

export const contributions = pgTable("contributions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  circleId: varchar("circle_id").references(() => circles.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  round: integer("round").notNull(),
  transactionHash: text("transaction_hash"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const payouts = pgTable("payouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  circleId: varchar("circle_id").references(() => circles.id).notNull(),
  recipientId: varchar("recipient_id").references(() => users.id).notNull(),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  round: integer("round").notNull(),
  transactionHash: text("transaction_hash"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCircleSchema = createInsertSchema(circles).omit({
  id: true,
  currentMembers: true,
  currentRound: true,
  createdAt: true,
  nextPayoutDate: true,
});

export const insertCircleMemberSchema = createInsertSchema(circleMembers).omit({
  id: true,
  joinedAt: true,
});

export const insertContributionSchema = createInsertSchema(contributions).omit({
  id: true,
  createdAt: true,
});

export const insertPayoutSchema = createInsertSchema(payouts).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Circle = typeof circles.$inferSelect;
export type InsertCircle = z.infer<typeof insertCircleSchema>;

export type CircleMember = typeof circleMembers.$inferSelect;
export type InsertCircleMember = z.infer<typeof insertCircleMemberSchema>;

export type Contribution = typeof contributions.$inferSelect;
export type InsertContribution = z.infer<typeof insertContributionSchema>;

export type Payout = typeof payouts.$inferSelect;
export type InsertPayout = z.infer<typeof insertPayoutSchema>;

// Extended types for API responses
export type CircleWithMembers = Circle & {
  members: (CircleMember & { user: User })[];
  creator: User;
  userMember?: CircleMember;
  progress: number;
  nextPayoutDays: number;
};

export type UserStats = {
  activeCircles: number;
  totalSaved: string;
  nextPayout: string;
  completedCircles: number;
};
