import db from "../data/data.js";
import bcrypt from "bcrypt";

export const listarUsersRepository = async () => {
  db.read();
  const users = db.data.users;
  return users;
};

export const obterUserRepository = async (id) => {
  db.read();
  const users = db.data.users;
  return users.find((user) => user.id === id);
};

export const obterUserByLoginRepository = async (login) => {
  db.read();
  const users = db.data.users;
  return users.find((user) => user.login === login);
};

export const createUserRepository = async (userData) => {
  db.read();
  const novoUser = {
    ...userData,
    id: db.data.users.length + 1,
    senha: await bcrypt.hash(userData.senha, 10),
  };
  db.data.users.push(novoUser);
  db.write();
  return novoUser;
};

export const atualizarUserRepository = async (id, updateData) => {
  db.read();
  const index = db.data.users.findIndex((user) => user.id === id);
  if (index !== -1) {
    db.data.users[index] = { ...db.data.users[index], ...updateData };
    db.write();
    return db.data.users[index];
  }
  return null;
};

export const atualizarParcialUserRepository = async (id, updateData) => {
  db.read();
  const index = db.data.users.findIndex((user) => user.id === id);
  if (index !== -1) {
    db.data.users[index] = { ...db.data.users[index], ...updateData };
    db.write();
    return db.data.users[index];
  }
  return null;
};

export const deletarUserRepository = async (id) => {
  db.read();
  const index = db.data.users.findIndex((user) => user.id === id);
  if (index !== -1) {
    db.data.users.splice(index, 1);
    db.write();
    return true;
  }
  return false;
};
