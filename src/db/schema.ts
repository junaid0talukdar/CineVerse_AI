import { pgTable, text, timestamp, integer, boolean, jsonb, serial, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const favorites = pgTable("favorites", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  mediaType: varchar("media_type", { length: 50 }).notNull(),
  mediaId: varchar("media_id", { length: 100 }).notNull(),
  title: text("title").notNull(),
  posterUrl: text("poster_url"),
  rating: varchar("rating", { length: 10 }),
  year: varchar("year", { length: 10 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const watchlist = pgTable("watchlist", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  mediaType: varchar("media_type", { length: 50 }).notNull(),
  mediaId: varchar("media_id", { length: 100 }).notNull(),
  title: text("title").notNull(),
  posterUrl: text("poster_url"),
  rating: varchar("rating", { length: 10 }),
  year: varchar("year", { length: 10 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const searchHistory = pgTable("search_history", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  query: text("query").notNull(),
  resultCount: integer("result_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  role: varchar("role", { length: 20 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const recommendations = pgTable("recommendations", {
  id: serial("id").primaryKey(),
  query: text("query").notNull(),
  mood: varchar("mood", { length: 50 }),
  results: jsonb("results"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
