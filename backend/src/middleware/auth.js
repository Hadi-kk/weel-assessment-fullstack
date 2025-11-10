import jwt from "jsonwebtoken";

export default function auth(required = true) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.substring(7)
      : null;

    if (!token) {
      if (!required) return next();
      return res.status(401).json({ error: "Missing Authorization token" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      console.error("JWT verification failed", err.message);
      return res.status(401).json({ error: "Invalid or expired token" });
    }
  };
}
