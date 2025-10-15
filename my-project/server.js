import dotenv from "dotenv";
import connectDB from "./src/config/config.js";
import app from "./src/app.js";
import mongoose from "mongoose";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        const conn = await connectDB();
        console.log("MongoDB connected successfully");

        const collections = [
            "roles",
            "permissions",
            "users",
            "categories",
            "properties",
            "rolepermissions",
        ];

        for (const name of collections) {
            const exists = await conn.connection.db.listCollections({ name }).hasNext();
            if (!exists) {
                await conn.connection.createCollection(name);
                console.log(`Created collection: ${name}`);
            }
        }

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error("Error starting server:", err);
        process.exit(1);
    }
};

startServer();
