import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();

// ==========================
// ✅ 1. CORS (FIRST)
// ==========================
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

// ==========================
// ✅ 2. BODY PARSER
// ==========================
app.use(express.json());

// ==========================
// ✅ 3. OPTIONAL RATE LIMITER
// ==========================
// app.use(rateLimiter);

// ==========================
// ✅ 4. TEST ROUTE
// ==========================
app.get("/test", (req, res) => {
  res.send("Server working ✅");
});

// ==========================
// ✅ 5. API ROUTES
// ==========================
app.use("/api/notes", notesRoutes);

// ==========================
// ✅ 6. SERVE FRONTEND (CRITICAL FIX)
// ==========================

const frontendPath = path.join(__dirname, "../frontend/dist");

// Serve static files (CSS, JS, assets)
app.use(express.static(frontendPath));

// Catch-all route → send React app
app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ==========================
// ✅ 7. ERROR HANDLER (LAST)
// ==========================
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// ==========================
// ✅ 8. START SERVER
// ==========================
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB Connection Failed:", err);
  });
