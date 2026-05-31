import { loginService } from "../services/authService.js";

export const validarLogin = async (req, res, next) => {
  try {
    const { login, senha } = req.body;
    const token = await loginService(login, senha);
    res.status(200).json({ token });
  } catch (error) {
    res.status(400).json({ mensagem: error.message });
  }
};
