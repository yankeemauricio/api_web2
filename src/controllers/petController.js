import { pets } from "../data/petData.js";

export const listarPets = (req, res) => {
  res.status(200).json(pets);
};

export const obterPet = (req, res) => {
  const { id } = req.params;
  const pet = pets.find((p) => p.id === Number(id));

  if (!pet) {
    return res.status(404).json({ message: "Pet não encontrado" });
  }

  res.status(200).json(pet);
};

export const criarPet = (req, res) => {
  const { nome, especie, raca, idade } = req.body;
  const novoPet = { id: pets.length + 1, nome, especie, raca, idade };
  pets.push(novoPet);
  res.status(201).json(novoPet);
};

export const atualizarPet = (req, res) => {
  const { id } = req.params;
  const index = pets.findIndex((p) => p.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Pet não encontrado" });
  }

  pets[index] = { id: Number(id), ...req.body };
  res.status(200).json(pets[index]);
};

export const atualizarParcialPet = (req, res) => {
  const { id } = req.params;
  const pet = pets.find((p) => p.id === Number(id));

  if (!pet) {
    return res.status(404).json({ message: "Pet não encontrado" });
  }
  if (req.body.nome) pet.nome = req.body.nome;
  if (req.body.especie) pet.especie = req.body.especie;
  if (req.body.raca) pet.raca = req.body.raca;
  if (req.body.idade) pet.idade = req.body.idade;
  res.status(200).json(pet);
};

export const deletarPet = (req, res) => {
  const { id } = req.params;
  const index = pets.findIndex((p) => p.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ mensagem: "Pet não encontrado" });
  }

  pets.splice(index, 1);
  res.status(200).json({ mensagem: "Pet deletado com sucesso" });
};
