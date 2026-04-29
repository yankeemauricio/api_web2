import { Router } from "express";
import {
  listarPets,
  obterPet,
  criarPet,
  atualizarParcialPet,
  atualizarPet,
  deletarPet,
} from "../controllers/petController.js";
import { validarPet } from "../validators/petValidator.js";
import verificarErros from "../middlewares/validatorMiddleware.js";

const router = Router();

router.get("/", listarPets);
router.get("/:id", obterPet);
router.post("/", validarPet, verificarErros, criarPet);
router.put("/:id", validarPet, verificarErros, atualizarPet);
router.patch("/:id", atualizarParcialPet);
router.delete("/:id", deletarPet);

export default router;
