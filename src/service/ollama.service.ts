import axios from "axios";

import ENV from "../utils/env";

const ollamaBaseUrl = ENV.OLLAMA_BASE_URL;

export default class OllamaService {
    private baseUrl: any;
    
    constructor(){
        this.baseUrl = ollamaBaseUrl;
    }

    public ollamaGenerate = async (model: any, prompt: any) => {
        try {
            const response = await axios.post(`${this.baseUrl}/api/generate`, {
                 model: model,
                 prompt: prompt,
                 stream: false
            })
            
            return {
                status: response.status,
                data: response.data
            };
        } catch (error: any) {
            console.error("Ollama Service Error:", error.message);
            return {
                status: false,
                error: error.message || "An error occurred while processing the request."
            }
        }
    }

    public ollamaChat = async (model: any, messages: any) => {
        try {
            const response = await axios.post(`${this.baseUrl}/api/chat`, {
                model: model,
                messages: messages,
                stream: false
            });
            
            return {
                status: response.status,
                data: response.data
            };
        } catch (error: any) {
            console.error("Ollama Service Error:", error.message);
            return {
                status: false,
                error: error.message || "An error occurred while processing the request."
            };
        }
    }
}