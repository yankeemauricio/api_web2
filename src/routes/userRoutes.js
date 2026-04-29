import { Router } from "express";
import {
  listarUsers,
  obterUser,
  criarUser,
  atualizarParcialUser,
  atualizarUser,
  deletarUser,
} from "../controllers/userController.js";
import { validarUser } from "../validators/userValidator.js";
import verificarErros from "../middlewares/validatorMiddleware.js";

const router = Router();

router.get("/", listarUsers);
router.get("/:id", obterUser);
router.post("/", validarUser, criarUser);
router.put("/:id", validarUser, atualizarUser);
router.patch("/:id", atualizarParcialUser);
router.delete("/:id", deletarUser);

export default router;
