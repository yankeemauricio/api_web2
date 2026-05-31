import express from "express";
import { listapetsPage, listaUsersPage } from "../controllers/webController.js";

const router = express.Router();

router.get("/pets", listapetsPage);
router.get("/users", listaUsersPage);

export default router;
