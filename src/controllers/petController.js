import {
  listarPetsService,
  obterPetService,
  createPetService,
  atualizarPetService,
  atualizarParcialPetService,
  deletarPetService,
} from "../services/petService.js";

export const listarPets = async (req, res, next) => {
  try {
    const pets = await listarPetsService();
    res.status(200).json(pets);
  } catch (error) {
    next(error);
  }
};

export const obterPet = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const pet = await obterPetService(id);

    if (!pet) {
      return res.status(404).json({ message: "Pet não encontrado" });
    }

    res.status(200).json(pet);
  } catch (error) {
    next(error);
  }
};

export const criarPet = async (req, res, next) => {
  try {
    const createPetData = req.body;
    const novoPet = await createPetService(createPetData);
    res.status(201).json(novoPet);
  } catch (error) {
    next(error);
  }
};

export const atualizarPet = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updateData = req.body;
    const petAtualizado = await atualizarPetService(id, updateData);
    res.status(200).json(petAtualizado);
  } catch (error) {
    next(error);
  }
};

export const atualizarParcialPet = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updateData = req.body;
    const petAtualizado = await atualizarParcialPetService(id, updateData);
    res.status(200).json(petAtualizado);
  } catch (error) {
    next(error);
  }
};

export const deletarPet = async (req, res, next) => {
  try {
    const id = req.params.id;
    const pet = await deletarPetService(id);
    res.status(200).json({ message: "Pet deletado com sucesso!" });
  } catch (error) {
    next(error);
  }
};
