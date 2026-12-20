import dotenv from "dotenv";

dotenv.config();

// Read one setting from .env and stop the server early if it is missing.
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name} in .env`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl: required("DATABASE_URL"),
  clientUrl: required("CLIENT_URL"),
};
