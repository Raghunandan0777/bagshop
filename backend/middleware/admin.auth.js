
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const adminAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.header("Authorization").replace("Bearer ", "");
        if (!token) {
            return res.status(401).json({ message: "No token provided, authorization denied" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded._id);
        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Access denied, admin only" });
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({ message: "Error authenticating admin", error: error.message });
    }
};

export default adminAuth;
