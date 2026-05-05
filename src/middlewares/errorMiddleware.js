export const globalErrorHandler = (error, req, res, next) => {
  console.error("ERRO DETECTADO:", error);
  console.error("STACK TRACE:", error.stack);

  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    status: "error",
    statusCode: statusCode,
    message: error.message || "Ocorreu um erro interno no servidor",
  });
};
