const jwt = require("jsonwebtoken");
const Blacklist = require("../models/blacklist.model");
const User = require("../models/user.model"); // ✅ Added: Correct User model import

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.header("Authorization") || req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "Access denied. No token provided." });
        }

        const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

        const isBlacklisted = await Blacklist.findOne({ token });
        if (isBlacklisted) {
            return res.status(401).json({ message: "Token is blacklisted. Please login again." });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // ✅ Fix: Fetch full user info instead of just the ID object
        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ message: "User not found." });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};

// 🔥 Dual Export Magic: This solves both auth.route.js and interview.route.js TypeErrors instantly!
authMiddleware.authUser = authMiddleware; 
module.exports = authMiddleware;