import mongoose from "mongoose";
import { env } from "./env";

export async function connectDatabase() {
  const mongoUri = env.mongoUri.trim();

  if (!mongoUri) {
    throw new Error("Variavel de ambiente de banco nao definida.");
  }

  if (!mongoUri.startsWith("mongodb://") && !mongoUri.startsWith("mongodb+srv://")) {
    throw new Error("URI de banco invalida.");
  }

  await mongoose.connect(mongoUri);
  console.log("[uniso] Conectado ao MongoDB");
}
