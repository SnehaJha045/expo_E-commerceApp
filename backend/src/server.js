import express from "express";
import cors from "cors";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://expo-e-commerce-app.vercel.app"
    ]
}));

app.use(express.json());
app.use(clerkMiddleware());

app.get("/", (req, res) => {
    res.send("Backend server is running successfully!");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Success",
        status: "Backend is running"
    });
});

// Export for Vercel
export default app;

// Run locally only
if (process.env.NODE_ENV !== "production") {
    const startServer = async () => {
        try {
            await connectDB();

            app.listen(ENV.PORT, () => {
                console.log(`Server is running on port ${ENV.PORT}`);
                console.log(`Health check: http://localhost:${ENV.PORT}/api/health`);
            });

        } catch (error) {
            console.error("Server startup error:", error);
            process.exit(1);
        }
    };

    startServer();
}

