import {pgtable, serial, text, boolean, timestamp, integer} from "drizzle-orm/pg-core";


export const users = pgtable("users" , {
id: seriqal("id").primarykey(),

name: text("name").notNull(),

email: text("email").notNull().unique(),

password: text("password").notNull(),

role: text("role").notNull().default("user"),

is_active: boolean("is_active").default(true),   
});

export const attendances = pgtable("attendances", {
    id: serial("id").primarykey(),

    user_id: integer("user_id").notNull().references(() => users.id),

    check_in: timestamp("check_in").defaultNow(),

    check_out: timestamp("check_out"),

    note: text("note"),
});