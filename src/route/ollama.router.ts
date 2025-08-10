import { Router } from "express";

import OllamaController from "../controller/ollama.controller";

const router = Router();
const ollamaController = new OllamaController();

router.post("/generate", ollamaController.generateTextResponse);
router.post("/chat", ollamaController.chatWithModal);

export default router;