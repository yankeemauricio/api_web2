export const authorize = (allowedRoles) => {
  return (req, res, next) => {
    // O user foi inserido no req pelo authMiddleware anterior
    const userRole = req.userRole;

    if (!userRole) {
      return res
        .status(403)
        .json({ message: "Acesso negado: Perfil não identificado." });
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: `Acesso negado: Seu perfil não tem permissão para esta rota.`,
      });
    }

    next();
  };
};
