import "./polyfill-buffer.js";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import connectDB from "./config/connect.js";
import { PORT } from "./config/config.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";
import busRoutes from "./routes/bus.js";
import ticketRoutes from "./routes/ticket.js";
import legalRoutes from "./routes/legal.js";
import { buildAdminJS } from "./config/setup.js";
import { openApiSpec } from "./docs/openapi.js";

dotenv.config();

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [
  ...(process.env.CLIENT_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  process.env.RENDER_EXTERNAL_URL,
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      if (process.env.NODE_ENV !== "production") {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(cookieParser());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.use(legalRoutes);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openApiSpec, {
    swaggerOptions: {
      persistAuthorization: true,
      withCredentials: true,
    },
  })
);

app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/bus", busRoutes);
app.use("/ticket", ticketRoutes);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await buildAdminJS(app);
    app.listen({ port: PORT, host: "0.0.0.0" }, (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log(`API docs  http://localhost:${PORT}/api-docs`);
        console.log(`About     http://localhost:${PORT}/about`);
        console.log(`Privacy   http://localhost:${PORT}/privacy`);
        console.log(`Terms     http://localhost:${PORT}/terms`);
        console.log(`Admin     http://localhost:${PORT}/admin`);
      }
    });
  } catch (error) {
    console.log("Error Starting Server--> ", error);
  }
};

start();
