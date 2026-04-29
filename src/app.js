import express from "express";
import petRoutes from "./routes/petRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import meuLogMiddleware from "./middlewares/logMiddleware.js";

const app = express();

app.use(express.json());
app.use(meuLogMiddleware);
app.use("/api/pets", petRoutes);
app.use("/api/users", userRoutes);

export default app;
