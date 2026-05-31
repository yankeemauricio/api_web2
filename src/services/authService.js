import { obterUserByLoginRepository } from "../repositories/userRepository.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const JWT_SECRET = "sua-chave-super-secreta-e-longa-12345";

export const loginService = async (login, senha) => {
  if (!login || !senha) {
    throw new Error("Login e senha são obrigatórios.");
  }
  const user = await obterUserByLoginRepository(login);

  if (!user) {
    throw new Error("Credenciais inválidas.");
  }

  const senhaValida = await bcrypt.compare(senha, user.senha);
  if (!senhaValida) {
    throw new Error("Credenciais inválidas.");
  }

  const payload = {
    userId: user.id,
    login: user.login,
    role: user.role,
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });

  return token;
};
