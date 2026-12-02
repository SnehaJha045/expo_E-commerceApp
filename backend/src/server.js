
import express from "express";
import { ENV } from "./config/env.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Success",
        status: "Backend is running"
    });
});

// Run locally only
if (ENV.NODE_ENV !== "production") {
    app.listen(ENV.PORT, () => {
        console.log(`Server is running on port ${ENV.PORT}`);
         console.log(`Health check: http://localhost:${ENV.PORT}/api/health`);
    });
}

// Export for Vercel
export default app;
