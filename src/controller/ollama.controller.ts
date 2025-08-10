import { Request, Response } from "express";

import OllamaService from "../service/ollama.service";

const ollamaService = new OllamaService();

export default class OllamaController {
  public generateTextResponse = async (req: Request, res: Response) => {
    const { model, prompt } = req.body;

    if (!model || !prompt) {
      return res.status(400).json({
        status: false,
        error: "Model and prompt are required.",
      });
    }

    try {
      const response = await ollamaService.ollamaGenerate(model, prompt);

      if (!response.status) {
        return res.status(400).send({
          status: false,
          error: response,
        });
      }

      return res.status(200).send({
        status: true,
        data: response.data,
      });
    } catch (error: any) {
      return res.status(500).send({
        status: false,
        error: error.message,
      });
    }
  };

  public chatWithModal = async (req: Request, res: Response) => {
    const { model, message } = req.body;

    if (!model || !message) {
      return res.status(400).json({
        status: false,
        error: "Model and message are required.",
      });
    }

    try {
      const response: any = await ollamaService.ollamaChat(model, message);

      if (!response.status) {
        return res.status(400).send({
          status: false,
          error:
            response.error || "An error occurred while processing the request.",
        });
      }

      return res.status(200).send({
        status: true,
        data: response.data,
      });
    } catch (error: any) {
      return res.status(500).send({
        status: false,
        error: error.message,
      });
    }
  };
}
