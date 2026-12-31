import { RateLimiterMemory } from "rate-limiter-flexible";

const rateLimiter = new RateLimiterMemory({
    points: 10,
    duration: 1800,
});

export default async function loginRateLimiter(req,res,next){
    try{
        await rateLimiter.consume(req.ip);
        await rateLimiter.consume(String(req.body?.email ?? "").toLowerCase());
        next();
    }catch(rej){
        res.status(429).json({
            "status": "failed",
            "retryAfter": `${Math.ceil(rej.msBeforeNext/1000)} sec`,
            "message": "Too many requests" 
        })
    }
}