import {
  listarUsersService,
  obterUserService,
  createUserService,
  atualizarUserService,
  atualizarParcialUserService,
  deletarUserService,
} from "../services/userService.js";

export const listarUsers = async (req, res, next) => {
  try {
    const users = await listarUsersService();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const obterUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const user = await obterUserService(id);

    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const criarUser = async (req, res, next) => {
  try {
    const createUserData = req.body;
    const novoUser = await createUserService(createUserData);
    res.status(201).json(novoUser);
  } catch (error) {
    next(error);
  }
};

export const atualizarUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updateData = req.body;
    const userAtualizado = await atualizarUserService(id, updateData);
    res.status(200).json(userAtualizado);
  } catch (error) {
    next(error);
  }
};

export const atualizarParcialUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updateData = req.body;
    const userAtualizado = await atualizarParcialUserService(id, updateData);
    res.status(200).json(userAtualizado);
  } catch (error) {
    next(error);
  }
};

export const deletarUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await deletarUserService(id);
    res.status(200).json({ message: "Usuário deletado com sucesso!" });
  } catch (error) {
    next(error);
  }
};
