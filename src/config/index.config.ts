import dotenv from "dotenv";

function loadEnv() {
  dotenv.config();
}

loadEnv();

type Config = {
  PORT: number;
  MONGO_URL: string;
  JWT_SECRET: string;
};

export const serverConfig: Config = {
  PORT: +(process.env.PORT ?? 3000),
  MONGO_URL: process.env.MONGO_URL ?? "mongodb://localhost:27017/shorturl",
  JWT_SECRET: process.env.JWT_SECRET ?? "secret",
};