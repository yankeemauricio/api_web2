import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
import petRoutes from "./routes/petRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import webRoutes from "./routes/webRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import meuLogMiddleware from "./middlewares/logMiddleware.js";
import { globalErrorHandler } from "./middlewares/errorMiddleware.js";
import path from "path";
import { fileURLToPath } from "url";
import { title } from "process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());
app.use(meuLogMiddleware);

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use("/api/pets", petRoutes);
app.use("/api/users", userRoutes);
app.use("/view", webRoutes);
app.use("/login", authRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(globalErrorHandler);

export default app;
