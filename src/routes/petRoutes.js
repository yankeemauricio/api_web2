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
import authMiddleware from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMIddleware.js";

const router = Router();

router.get("/", authMiddleware, authorize(["admin"]), listarPets);
router.get("/:id", authMiddleware, authorize(["admin"]), obterPet);
router.post(
  "/",
  authMiddleware,
  authorize(["admin"]),
  validarPet,
  verificarErros,
  criarPet,
);
router.put(
  "/:id",
  authMiddleware,
  authorize(["admin"]),
  validarPet,
  verificarErros,
  atualizarPet,
);
router.patch("/:id", authMiddleware, authorize(["admin"]), atualizarParcialPet);
router.delete("/:id", authMiddleware, authorize(["admin"]), deletarPet);

export default router;
