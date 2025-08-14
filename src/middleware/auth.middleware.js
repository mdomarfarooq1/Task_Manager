import jwt from 'jsonwebtoken';


export const verifyToken = (req, res, next) => {
    const token = req.cookies.token; // Get the token from cookies
    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded ) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }
        console.log("Decoded token:", decoded);
        req.userId = decoded.userId; // Attach userId to request object
        next();
 
    } catch (error) {
        console.log("Error verifying token:", error);
        res.status(403).json({ success: false, message: "Unauthorized" });
    }
}