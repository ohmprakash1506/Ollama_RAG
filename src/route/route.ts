import { Router } from "express";
import ollamaRoute from "./ollama.router"

const router = Router();

const defaultRoute = [
    {
        path: "/ollama",
        route: ollamaRoute
    }
]

defaultRoute.forEach((route: any) => {
    router.use(route.path, route.route);
})

export default router;