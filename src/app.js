import express from "express";
import petRoutes from "./routes/petRoutes.js";
import meuLogMiddleware from "./middlewares/logMiddleware.js";

const app = express();

app.use(express.json());
app.use(meuLogMiddleware);
app.use("/api/pets", petRoutes);

export default app;
