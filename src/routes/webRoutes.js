import express from "express";
import { listapetsPage, listaUsersPage } from "../controllers/webController.js";

const router = express.Router();

router.get("/pets-view", listapetsPage);
router.get("/users-view", listaUsersPage);

export default router;
