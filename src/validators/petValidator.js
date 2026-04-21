import { body, validationResult } from "express-validator";
import verificarErros from "../middlewares/validatorMiddleware.js";

export const validarPet = [
  body("nome")
    .trim()
    .notEmpty()
    .withMessage("O nome é obrigatório")
    .isLength({ min: 3 })
    .withMessage("O nome deve ter pelo menos 3 caracteres"),

  body("especie")
    .notEmpty()
    .withMessage("A espécie é obrigatória")
    .isIn(["Cão", "Gato", "Pássaro"])
    .withMessage("Espécie inválida (Validas: 1.Cão 2.Gato 3.Pássaro)"),

  body("idade")
    .isInt({ min: 0 })
    .withMessage("A idade deve ser um número positivo"),

  body("raca")
    .isLength({ max: 20 })
    .withMessage("A raça deve ter no máximo 20 caracteres"),

  verificarErros,
];
