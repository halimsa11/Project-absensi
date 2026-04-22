import  "dotenv/config"

export default {
    schema: "./db/schema.js",
    out: "./drizzle",
    dialect: "postgresql",
    dbCrendeails: {
        url: process.env.DATABASE_URL,
    },
}