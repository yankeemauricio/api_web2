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

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gerenciamento de usuários do sistema
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Lista todos os usuários
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista retornada com sucesso.
 *
 *   post:
 *     summary: Cria um novo usuário
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso.
 */

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Obtém um usuário pelo ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuário encontrado.
 *       404:
 *         description: Usuário não encontrado.
 *
 *   put:
 *     summary: Atualiza um usuário completamente (Full Update)
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso.
 *
 *   patch:
 *     summary: Atualiza campos específicos de um usuário (Partial Update)
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *               idade:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Usuário atualizado parcialmente.
 *
 *   delete:
 *     summary: Remove um usuário do sistema
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuário deletado com sucesso.
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - nome
 *         - email
 *         - idade
 *       properties:
 *         id:
 *           type: integer
 *           description: ID gerado automaticamente.
 *         nome:
 *           type: string
 *         email:
 *           type: string
 *         idade:
 *           type: integer
 */

router.get("/", listarUsers);
router.get("/:id", obterUser);
router.post("/", validarUser, criarUser);
router.put("/:id", validarUser, atualizarUser);
router.patch("/:id", atualizarParcialUser);
router.delete("/:id", deletarUser);

export default router;
