export const petListaResponseDTO = (pets) => {
  const petsDTO = pets.map((pet) => {
    const { id, ...dadosPet } = pet;
    return dadosPet;
  });
  return petsDTO;
};

export const petResponseDTO = (pet) => {
  const { id, ...dadosPet } = pet;
  return dadosPet;
};
