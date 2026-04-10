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
// ✅ 1. CORS (FIRST ALWAYS)
// ==========================

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

// ==========================
// ✅ 2. JSON PARSER
// ==========================

app.use(express.json());

// ==========================
// ✅ 3. TEST ROUTE (VERY IMPORTANT)
// ==========================

app.get("/test", (req, res) => {
  res.send("Server working ✅");
});

// ==========================
// ✅ 4. RATE LIMITER (TEMP DISABLE)
// ==========================

// ❗ Comment this for now to debug
// app.use(rateLimiter);

// ==========================
// ✅ 5. ROUTES
// ==========================

app.use("/api/notes", notesRoutes);

// ==========================
// ✅ 6. ERROR HANDLER (IMPORTANT)
// ==========================

app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.message);

  res.status(500).json({
    message: "Internal Server Error",
  });
});

// ==========================
// ✅ 7. PRODUCTION STATIC
// ==========================

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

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
