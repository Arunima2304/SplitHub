import jwt from "jsonwebtoken";
import User from "../models/User.mjs"; // Import User model to fetch user data if needed

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Fetch user (without password) and attach to request
    const user = await User.findById(decoded.id).select("-password"); 
    
    if (!user) {
        return res.status(401).json({ error: "Invalid token. User not found." });
    }
    
    req.user = user._id; // Store user ID for controller access
    next();
  } catch (err) {
    console.error("JWT Verification Error:", err.message);
    res.status(401).json({ error: "Invalid or expired token." });
  }
};