import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import connectRedis from "./config/redis.js";

import productRoutes from "./routes/product.routes.js";

dotenv.config();

const app = express();

app.use(express.json());

// Routes
app.use("/api/products", productRoutes);

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "Redis Product API is running!",
    });
});

// Start application
const startServer = async () => {
    try {
        await connectDB();
        await connectRedis();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();