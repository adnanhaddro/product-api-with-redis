// utils/cache.js

import redisClient from "../config/redis.js";

export const invalidateProductCache = async () => {
    try {
        for await (const key of redisClient.scanIterator({
        MATCH: "products:/api/products*",
        COUNT: 100,
        })) {
        await redisClient.del(key);
        }
    } catch (error) {
        console.error("Cache invalidation failed:", error);
    }
};