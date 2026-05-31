import bcrypt from "bcrypt";
import db from "../data/data.js";

const atualizarSenhas = async () => {
  try {
    db.read();
    const usuarios = db.data.users.map((user) => ({
      ...user,
      senha: bcrypt.hashSync(user.senha, 10),
    }));
    db.data.users = usuarios;
    db.write();
  } catch (error) {
    console.error("Erro ao atualizar senhas:", error);
  }
};

atualizarSenhas();

export default atualizarSenhas;
