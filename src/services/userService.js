import {
  listarUsersRepository,
  obterUserRepository,
  createUserRepository,
  atualizarUserRepository,
  atualizarParcialUserRepository,
  deletarUserRepository,
} from "../repositories/userRepository.js";
import {
  userListaResponseDTO,
  userResponseDTO,
} from "../dtos/userResponseDTO.js";

export const listarUsersService = async () => {
  const listarUsers = await listarUsersRepository();
  if (!listarUsers) {
    const error = new Error("Nenhum usuário encontrado :(");
    error.statusCode = 404;
    throw error;
  }
  return userListaResponseDTO(listarUsers);
};

export const obterUserService = async (id) => {
  const user = await obterUserRepository(id);
  if (!user) {
    const error = new Error("Usuário não encontrado :(");
    error.statusCode = 404;
    throw error;
  }
  return userResponseDTO(user);
};

export const createUserService = async (createUserData) => {
  const novoUser = await createUserRepository(createUserData);
  if (!novoUser) {
    const error = new Error("Erro ao criar usuário :(");
    error.statusCode = 500;
    throw error;
  }
  return userResponseDTO(novoUser);
};

export const atualizarUserService = async (id, updateData) => {
  const userAtualizado = await atualizarUserRepository(id, updateData);
  if (!userAtualizado) {
    const error = new Error("Usuário não encontrado para atualização :(");
    error.statusCode = 404;
    throw error;
  }
  return userResponseDTO(userAtualizado);
};

export const atualizarParcialUserService = async (id, updateData) => {
  const userAtualizado = await atualizarParcialUserRepository(id, updateData);
  if (!userAtualizado) {
    const error = new Error(
      "Usuário não encontrado para atualização parcial :(",
    );
    error.statusCode = 404;
    throw error;
  }
  return userResponseDTO(userAtualizado);
};

export const deletarUserService = async (id) => {
  const userDeletado = await deletarUserRepository(id);
  if (!userDeletado) {
    const error = new Error("Usuário não encontrado para exclusão :(");
    error.statusCode = 404;
    throw error;
  }
  return userDeletado;
};
