import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

// Extend Express Request to include user property
interface AuthRequest extends Request {
  user?: string | JwtPayload;
}

export default function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Malformed token" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ message: "JWT secret not set" });
  }

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // properly typed as string | JwtPayload
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}
