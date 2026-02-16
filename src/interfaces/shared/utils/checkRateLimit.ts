import { redis } from "../utils/redis";

export async function checkRateLimit(userId: string, limit: number) {
  const key = `usage_${userId}_${new Date().toDateString()}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 86400); // 24h
  if (count > limit) throw new Error("Daily limit reached");
}
