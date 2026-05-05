import db from "../data/data.js";

export const listarPetsRepository = async () => {
  db.read();
  const pets = db.data.pets;
  return pets;
};

export const obterPetRepository = async (id) => {
  db.read();
  const pets = db.data.pets;
  return pets.find((pet) => pet.id === id);
};

export const createPetRepository = async (petData) => {
  db.read();
  const novoPet = { ...petData, id: db.data.pets.length + 1 };
  db.data.pets.push(novoPet);
  db.write();
  return novoPet;
};

export const atualizarPetRepository = async (id, updateData) => {
  db.read();
  const pets = db.data.pets;
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    pets[index] = { ...pets[index], ...updateData };
    db.write();
    return pets[index];
  }
  return new Error("Pet não encontrado para atualização :(");
};

export const atualizarParcialPetRepository = async (id, updateData) => {
  db.read();
  const pets = db.data.pets;
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    pets[index] = { ...pets[index], ...updateData };
    db.write();
    return pets[index];
  }
  return new Error("Pet não encontrado para atualização parcial :(");
};

export const deletarPetRepository = async (id) => {
  db.read();
  const pets = db.data.pets;
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    pets.splice(index, 1);
    db.write();
    return true;
  }
  return new Error("Pet não encontrado para exclusão :(");
};
