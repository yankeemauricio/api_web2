import express from "express";
import jwt from "jsonwebtoken";
import { validarLogin } from "../controllers/authController.js";

const router = express.Router();

router.post("/", validarLogin);

export default router;
