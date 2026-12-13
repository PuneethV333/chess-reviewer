import { env } from "./env";
import { createClient } from "redis";

export const redisClient = createClient({
  url: env.REDIS_URL,
  socket: {
    tls: true,
    rejectUnauthorized: false,
  },
});

redisClient.on("error", (err: Error) => {
  console.log("Redis error", err.message);
});

redisClient.on("connect", () => {
    console.log("Redis connected...");
});

redisClient.on("ready", () => {
    console.log("Redis ready to use...");
});

export const connectRedis = async () => {
  try{
    await redisClient.connect();
    console.log('connected to redis');
  }catch(err) {
    console.error(err);
    process.exit(1);
  }
}