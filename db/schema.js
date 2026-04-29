import { pgTable, serial, text, boolean, timestamp, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(), // Perbaikan: primaryKey
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"),
  isActive: boolean("is_active").default(true), // Opsional: camelCase untuk properti TS
});

export const attendances = pgTable("attendances", { // Perbaikan: pgTable
  id: serial("id").primaryKey(), // Perbaikan: primaryKey
  userId: integer("user_id") // Nama variabel properti sebaiknya userId
    .notNull()
    .references(() => users.id),
  checkIn: timestamp("check_in").defaultNow(),
  checkOut: timestamp("check_out"),
  note: text("note"),
});