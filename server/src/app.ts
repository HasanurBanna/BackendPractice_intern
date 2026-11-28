import express from "express";
import { allRoutes } from "./app/routes/index.ts";
import { AppError } from "./errors/AppError.ts";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler.ts";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hi!, I'm Hasan");
});

// All Routes
app.use("/api/v1", allRoutes);

// 404 Handler
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// Global error handler (Always last)
app.use(globalErrorHandler);

export default app;
