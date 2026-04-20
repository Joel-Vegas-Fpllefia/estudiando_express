import "dotenv/config";
import express from "express";
import cors from "cors";
import usersRoutes from "./routes/usersRoutes.js";
import cervezaRoutes from "./routes/cervezaRoutes.js";

import connectDB from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/users", usersRoutes);
app.use("/cerveza", cervezaRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando al PORT: ${PORT}`);
  });
});
