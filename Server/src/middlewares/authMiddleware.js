import { verifyAccessToken } from "../utils/jwt.js";
import User from "../models/User.js";
export const requireAuth = async(req, res, next) =>{
    const header = req.headers.authorization;
    if (!header) {
    return res.status(401).json({ message: "Unauthorized, no token provided" });
    }
    const token = header.split(' ')[1]

    if(!token){
        return res.status(401).json({ message: "Unauthorized, no token provided" })
    }
    try{
        const decoded = verifyAccessToken(token)
        req.user = {
            id: decoded.id,
            role: decoded.role
        };
        next()
    } catch(err){
      return res.status(401).json({
      status: "failed",
      message: "Invalid or expired token",
    })
    }
}