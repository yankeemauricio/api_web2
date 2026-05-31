import { body, validationResult } from "express-validator";

export const validarLogin = [
  body("login").notEmpty().withMessage("O login é obrigatório"),
  body("senha").notEmpty().withMessage("A senha é obrigatória"),
];
