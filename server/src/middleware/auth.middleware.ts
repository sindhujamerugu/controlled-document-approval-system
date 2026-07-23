import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("JWT_SECRET must be set in production");
    }
    console.warn("Warning: JWT_SECRET is not set. Using default development secret.");
    return "mysecretkey";
  }
  return secret;
};

const JWT_SECRET: string = getJwtSecret();

export interface AuthRequest extends Request {
  user?: {
    id: number;
    role: string;
    email?: string;
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET) as unknown as {
      id: number;
      role: string;
      email?: string;
    };
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid authentication token" });
  }
};