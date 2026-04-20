import Cervezas from "../modules/Cervezas.js";

const getCervezas = async (req, res) => {
  try {
    const dades = await Cervezas.find().sort({ createdAt: -1 });
    res.json({
      dades,
      total: dades.length,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// BUSCAR POR ID

const getCervezasById = async (req, res) => {
  try {
    const cerveza = await Cervezas.findById(req.params.id);
    if (!cerveza) {
      return res.status(404).json({
        error: "Cerveza no encontrada",
      });
    }
    res.json(cerveza);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Crear cervezas

const createCerveza = async (req, res) => {
  try {
    const nova = await Cervezas.create(req.body);
    res.status(201).json(nova);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export { getCervezasById, getCervezas, createCerveza };
