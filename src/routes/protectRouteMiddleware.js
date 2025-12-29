import admin from "firebase-admin";

export const protectRouteMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authtoken;
        if (!token) {
            throw new Error("No token provided");
        }
        const user = await admin.auth().verifyIdToken(token);
        req.user = user;

        next();
    } catch (error) {
        res.status(401).json({ error: "Login required" });
    }
}