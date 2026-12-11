import redisClient from "../config/redis.js";

const cache = (duration = 60) => {
    return async (req, res, next) => {
        try {
            const cacheKey = `products:${req.originalUrl}`;

            const cachedData = await redisClient.get(cacheKey);

            if (cachedData) {
                console.log("CACHE HIT");

                return res.status(200).json({
                source: "Redis Cache",
                data: JSON.parse(cachedData),
                });
            }

            console.log("CACHE MISS");

            const originalJson = res.json.bind(res);

            res.json = (data) => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                redisClient
                    .setEx(cacheKey, duration, JSON.stringify(data))
                    .catch((error) => console.error("Cache write failed:", error));
                }

                return originalJson(data);
            };

            next();
        } catch (error) {
            console.error("Cache read failed:", error);
            next();
        }
    };
};

export default cache;