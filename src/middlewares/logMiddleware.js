const meuLogMiddleware = (req, res, next) => {
  const horaAtual =
    new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString();
  console.log(`${horaAtual} - ${req.method} ${req.url} IP: ${req.ip}`);
  next();
};

export default meuLogMiddleware;
