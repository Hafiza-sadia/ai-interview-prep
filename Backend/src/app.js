const express = require("express");
const cookieParser = require("cookie-parser"); // ✅ Added: Cookies read karne ke liye
const cors = require("cors"); // ✅ Added: Frontend-Backend connection allow karne ke liye
const interviewRouter = require("./routes/interview.route");
const authRoutes = require("./routes/auth.route");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser()); // ✅ Added: Express ko cookies pass karne ke liye middleware

// ✅ Added: CORS Setup (Frontend se request accept karne ke liye)
app.use(cors({
    origin: "http://localhost:5173", // Aapke Vite React frontend ka URL
    credentials: true // Crucial: Taaki cookies frontend aur backend ke beech transfer ho sakein
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/v1/interview", interviewRouter);
module.exports = app;