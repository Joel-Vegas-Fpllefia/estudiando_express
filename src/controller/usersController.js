let usuarios = [
  {
    id: "1",
    nom: "Daw",
  },
];

const getUsers = (req, res) => {
  res.json({
    dades: usuarios,
  });
};

export { getUsers };
