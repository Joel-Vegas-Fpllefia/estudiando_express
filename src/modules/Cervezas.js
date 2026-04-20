import mongoose from "mongoose";

const cervezaSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, "El nom es obligatori"],
      trim: true,
    },
    graduacio: {
      type: Number,
      required: true,
      min: [0, "La graduació ha de ser positiva"],
      max: 20,
    },
    tipus: {
      type: String,
      type: String,
      trim: true,
    },
    descripcio: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Cerveza", cervezaSchema);
