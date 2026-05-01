import dotenv from "dotenv";

dotenv.config();

const databaseUrl =
  process.env.MONGO_URI ??
  process.env.DATABASE_URL ??
  process.env.MONGODB_URI ??
  "mongodb://localhost:27017/unisobarber";

export const env = {
  port: Number(process.env.PORT) || 3333,
  nodeEnv: process.env.NODE_ENV ?? "development",
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:5173",
  mongoUri: databaseUrl,
};
