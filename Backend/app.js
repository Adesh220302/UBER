import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Routes
import userRoutes from "./routes/user.routes.js";
import captainRoutes from "./routes/captain.routes.js";

const app = express();

/* ======================
   MIDDLEWARES
====================== */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173", // frontend
    credentials: true,
  })
);

/* ======================
   TEST ROUTE
====================== */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Uber-like backend is running 🚀",
  });
});

/* ======================
   ROUTES
====================== */
app.use("/api/users", userRoutes);
app.use("/api/captains", captainRoutes);

export default app;
