const express = require("express");
const cors = require("cors");
require("dotenv").config();

const analyzeRoute = require("./routes/analyzeRoute");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/analyze", analyzeRoute);

// Health check endpoint
app.get("/", (req, res) => {
    res.json({
        message: "AI Object Learning API is running!",
        version: "1.0.0",
        endpoints: {
            analyze: "POST /api/analyze",
        },
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Unhandled Error:", err.message);
    res.status(500).json({
        success: false,
        error: err.message || "Internal server error",
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
    console.log(`📡 API endpoint: POST http://localhost:${PORT}/api/analyze`);
});
