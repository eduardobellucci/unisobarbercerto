import { app } from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./config/database";

const start = async () => {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      console.log(`[uniso] API rodando na porta ${env.port}`);
    });
  } catch (error) {
    console.error("[uniso] Erro ao conectar no MongoDB", error);
    process.exit(1);
  }
};

start();
