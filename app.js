import express from "express";

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

let pets = [
  { id: 1, nome: "Buddy", especie: "Dog", raca: "Golden Retriever", idade: 5 },
  { id: 2, nome: "Mittens", especie: "Cat", raca: "Maine Coon", idade: 3 },
  { id: 3, nome: "Charlie", especie: "Dog", raca: "Labrador", idade: 2 },
  { id: 4, nome: "Luna", especie: "Cat", raca: "Siamese", idade: 4 },
  { id: 5, nome: "Max", especie: "Dog", raca: "Bulldog", idade: 6 },
  { id: 6, nome: "Bella", especie: "Cat", raca: "Persian", idade: 1 },
  { id: 7, nome: "Rocky", especie: "Dog", raca: "Boxer", idade: 3 },
  { id: 8, nome: "Lucy", especie: "Cat", raca: "Ragdoll", idade: 2 },
  { id: 9, nome: "Daisy", especie: "Dog", raca: "Beagle", idade: 4 },
  { id: 10, nome: "Simba", especie: "Cat", raca: "Bengal", idade: 5 },
];

//MIDDLEWARE PARA PARSEAR JSON
app.use(express.json());

//ROTAS
// Rota de teste
app.get("/", (req, res) => {
  res.status(200).send("API de Pets está funcionando!");
});
// Rota para listar todos os pets
app.get("/pets", (req, res) => {
  res.status(200).json(pets);
});
// Rota para obter um pet por ID
app.get("/pets/:id", (req, res) => {
  const { id } = req.params;
  const pet = pets.find((p) => p.id === Number(id));

  if (!pet) {
    return res.status(404).json({ message: "Pet não encontrado" });
  }

  res.status(200).json(pet);
});

// Rota para criar um novo pet
app.post("/pets", (req, res) => {
  const { nome, especie, raca, idade } = req.body;
  const novoPet = {
    id: pets.length + 1,
    nome,
    especie,
    raca,
    idade,
  };
  pets.push(novoPet);
  res.status(201).json(novoPet);
});

// Rota para atualizar um pet existente
app.put("/pets/:id", (req, res) => {
  const { id } = req.params;
  const index = pets.findIndex((p) => p.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Pet não encontrado" });
  }

  pets[index] = { id: Number(id), ...req.body };
  res.status(200).json(pets[index]);
});

// Rota para deletar um pet
app.delete("/pets/:id", (req, res) => {
  const { id } = req.params;
  const tamanhoInicial = pets.length;
  pets = pets.filter((p) => p.id !== Number(id));
  res.status(200).json({ message: "Pet removido com sucesso" });
});

app.use((req, res, next) => {
  res.status(404).json({ message: "Rota não encontrada" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
