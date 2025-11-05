import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
export const users = pgTable("users", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    name: text("name").notNull(),
    telegramChatId: text("telegram_chat_id").default(""),
    telegramToken: text("telegram_token").default(""),
    telegramotp: boolean("telegramotp").default(false),
    // Security & auth
    twoFactorSecret: text("two_factor_secret"),
    twoFactorEnabled: boolean("two_factor_enabled").default(false),
    // Preferences
    newsLatters: boolean("news_latters").default(false),
    autoReply: boolean("auto_reply").default(false),
    theme: text("theme").default("light"),
    language: text("language").default("en"),
    // Contact info
    phone: varchar("phone"),
    profileImage: text("profile_image"),
    bio: text("bio"),
    // Tracking
    emailVerified: boolean("email_verified").default(false),
    phoneVerified: boolean("phone_verified").default(false),
    lastLogin: timestamp("last_login"),
    loginAttempts: integer("login_attempts").default(0),
    status: text("status").default("active"),
    // Password reset
    resetToken: text("reset_token"),
    resetTokenExpiry: timestamp("reset_token_expiry"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
    deletedAt: timestamp("deleted_at"),
});
export const contactMessages = pgTable("contact_messages", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    subject: text("subject").notNull(),
    message: text("message").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});
export const skills = pgTable("skills", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    name: text("name").notNull(),
    level: integer("level").notNull(),
    icon: text("icon").notNull(),
    color: text("color").notNull(),
    isAdditional: boolean("is_additional").default(false),
    order: integer("order").default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
export const services = pgTable("services", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    title: text("title").notNull(),
    description: text("description").notNull(),
    price: text("price").notNull(),
    features: json("features").$type().notNull(),
    icon: text("icon").notNull(),
    order: integer("order").default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
export const projects = pgTable("projects", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    title: text("title").notNull(),
    description: text("description").notNull(),
    content: text("content"), // For case study page
    image: text("image").notNull(),
    technologies: json("technologies").$type().notNull(),
    gradientFrom: text("gradient_from").notNull(),
    gradientTo: text("gradient_to").notNull(),
    demoUrl: text("demo_url"),
    githubUrl: text("github_url"),
    featured: boolean("featured").default(false),
    order: integer("order").default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
export const experiences = pgTable("experiences", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    period: text("period").notNull(),
    title: text("title").notNull(),
    company: text("company").notNull(),
    description: json("description").$type(),
    gpa: text("gpa"),
    coursework: text("coursework"),
    color: text("color").notNull(),
    order: integer("order").default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
export const blogPosts = pgTable("blog_posts", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    title: text("title").notNull(),
    excerpt: text("excerpt").notNull(),
    content: text("content").notNull(),
    author: text("author").notNull(),
    slug: text("slug").notNull().unique(),
    published: boolean("published").default(false),
    featuredImage: text("featured_image"),
    tags: json("tags").$type().default([]),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    email: text("email").notNull().unique(),
    isActive: boolean("is_active").default(true),
    subscribedAt: timestamp("subscribed_at").notNull().defaultNow(),
    unsubscribedAt: timestamp("unsubscribed_at"),
});
export const insertUserSchema = createInsertSchema(users).pick({
    email: true,
    password: true,
    name: true,
});
export const loginUserSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
    twoFactorCode: z.string().optional(),
});
export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
    name: true,
    email: true,
    phone: true,
    subject: true,
    message: true,
});
export const insertSkillSchema = createInsertSchema(skills).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
export const insertServiceSchema = createInsertSchema(services).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
export const insertProjectSchema = createInsertSchema(projects).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
export const insertExperienceSchema = createInsertSchema(experiences).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
export const insertNewsletterSubscriberSchema = createInsertSchema(newsletterSubscribers).omit({
    id: true,
    subscribedAt: true,
    unsubscribedAt: true,
});
