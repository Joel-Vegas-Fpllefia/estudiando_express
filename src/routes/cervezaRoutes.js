import express from "express";
import {
  getCervezasById,
  getCervezas,
  createCerveza,
} from "../controller/cervezasController.js";
const router = express.Router();

router.get("/", getCervezas);
router.get("/:id", getCervezas);
router.post("/", createCerveza);

export default router;
