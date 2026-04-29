export const userListaResponseDTO = (users) => {
  const usersDTO = users.map(
    (user) =>
      ({ id, ...dadosUser }) =>
        dadosUser,
  );
  return usersDTO;
};

export const userResponseDTO = (user) => {
  const { id, ...dadosUser } = user;
  return dadosUser;
};
