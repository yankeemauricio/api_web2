export const userListaResponseDTO = (users) => {
  const usersDTO = users.map((user) => {
    const { id, ...dadosUser } = user;
    return dadosUser;
  });
  return usersDTO;
};

export const userResponseDTO = (user) => {
  const { id, ...dadosUser } = user;
  return dadosUser;
};
