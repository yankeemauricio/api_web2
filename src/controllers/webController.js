import { listarPetsService } from "../services/petService.js";
import { listarUsersService } from "../services/userService.js";

export const listapetsPage = async (req, res, next) => {
  try {
    const pets = await listarPetsService();

    res.render("pets", {
      title: "Nossos Pets",
      pets: pets,
    });
  } catch (error) {
    next(error);
  }
};

export const listaUsersPage = async (req, res, next) => {
  try {
    const users = await listarUsersService();

    res.render("users", {
      title: "Gestão de Usuários",
      users: users,
    });
  } catch (error) {
    next(error);
  }
};
