import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { env } from "./config/env";
import { router } from "./routes";

const app = express();

const corsOptions = env.nodeEnv === "development" ? { origin: true } : { origin: env.frontendUrl };
app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("API funcionando");
});

app.use("/api", router);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Rota não encontrada." });
});

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: "Erro interno do servidor." });
});

export { app };

