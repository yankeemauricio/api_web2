import { body, validationResult } from "express-validator";

export const validarUser = [
  body("nome")
    .trim()
    .notEmpty()
    .withMessage("O nome é obrigatório")
    .isLength({ min: 2 })
    .withMessage("O nome deve ter pelo menos 2 caracteres"),

  body("email").isEmail().withMessage("O email é inválido").normalizeEmail(),

  body("idade")
    .isInt({ min: 0 })
    .withMessage("A idade deve ser um número positivo"),

  body("login").notEmpty().withMessage("O login é obrigatório"),

  body("senha")
    .notEmpty()
    .withMessage("A senha é obrigatória")
    .isLength({ min: 6 })
    .withMessage("A senha deve ter pelo menos 6 caracteres"),
];
