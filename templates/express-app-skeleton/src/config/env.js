import "dotenv/config";

const required = [];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
}

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 3847,
  corsOrigin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || true,
};
