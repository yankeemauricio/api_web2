import {
  listarPetsRepository,
  obterPetRepository,
  createPetRepository,
  atualizarPetRepository,
  atualizarParcialPetRepository,
  deletarPetRepository,
} from "../repositories/petRepository.js";
import { petListaResponseDTO, petResponseDTO } from "../dtos/petResponseDTO.js";

export const listarPetsService = async () => {
  const listarPets = await listarPetsRepository();
  if (!listarPets) {
    const error = new Error("Nenhum pet encontrado :(");
    error.statusCode = 404;
    throw error;
  }
  return petListaResponseDTO(listarPets);
};

export const obterPetService = async (id) => {
  const pet = await obterPetRepository(id);
  if (!pet) {
    const error = new Error("Pet não encontrado :(");
    error.statusCode = 404;
    throw error;
  }
  return petResponseDTO(pet);
};

export const createPetService = async (createPetData) => {
  const novoPet = await createPetRepository(createPetData);
  if (!novoPet) {
    const error = new Error("Erro ao criar pet :(");
    error.statusCode = 500;
    throw error;
  }
  return petResponseDTO(novoPet);
};

export const atualizarPetService = async (id, updateData) => {
  const petAtualizado = await atualizarPetRepository(id, updateData);
  if (!petAtualizado) {
    const error = new Error("Pet não encontrado para atualização :(");
    error.statusCode = 404;
    throw error;
  }
  return petResponseDTO(petAtualizado);
};

export const atualizarParcialPetService = async (id, updateData) => {
  const petAtualizado = await atualizarParcialPetRepository(id, updateData);
  if (!petAtualizado) {
    const error = new Error("Pet não encontrado para atualização parcial :(");
    error.statusCode = 404;
    throw error;
  }
  return petResponseDTO(petAtualizado);
};

export const deletarPetService = async (id) => {
  const petDeletado = await deletarPetRepository(id);
  if (!petDeletado) {
    const error = new Error("Pet não encontrado para exclusão :(");
    error.statusCode = 404;
    throw error;
  }
  return petDeletado;
};
