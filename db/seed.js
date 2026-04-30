import {db} from "./index.js"
import {users} from "./schema.js"
import bcrypt from "bcryptjs";

const seed = async () => {
    try{
        console.log("seeding data...")

        const hashedPassword = await bcrypt.hash("123456", 10)

        await db.insert(users).values({
            name: "admin",
            email:"admin@gmail.com",
            password: hashedPassword,
            role: "admin",
            is_active: true,
        });

        await db.insert(users).values([
            {
                name: "ahmad",
                email: "ahmad@gmail.com",
                password: hashedPassword,
                role:"user",
                is_active: true,
            },
            {
                name: "budi",
                email: "budi@gmail.com",
                password: hashedPassword,
                role:"user",
                is_active: true,
            },
        ]);
        console.log("seed selesai...");
        process.exit(0);
        } catch (error) {
            console.error("seeding error:", error);
            process.exit(1);
        }
}

seed()