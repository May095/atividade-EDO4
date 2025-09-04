import { Router } from "express";
import * as ReceitaController from "../controller/receitaController.js";
import { autenticar } from "../../middlewares/authMiddleware.js";

const router = Router();

router.post("/", autenticar, ReceitaController.criarReceita);
router.get("/", ReceitaController.listarTodas);
router.get("/ingrediente", ReceitaController.buscarPorIngrediente);
router.get("/:id", ReceitaController.buscarPorId);
router.delete("/:id", autenticar, ReceitaController.removerReceita);

export default router;
