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

const router = Router();

router.get("/", listarPets);
router.get("/pet/:id", obterPet);
router.post("/pet", validarPet, criarPet);
router.put("/pet/:id", validarPet, atualizarPet);
router.patch("/pet/:id", atualizarParcialPet);
router.delete("/pet/:id", deletarPet);

export default router;
