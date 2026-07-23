import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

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

const JWT_SECRET = getJwtSecret();

const VALID_ROLES = new Set(["AUTHOR", "REVIEWER", "ADMIN", "VIEWER"]);

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  role: "AUTHOR" | "REVIEWER" | "ADMIN" | "VIEWER";
}) => {
  if (!data.name?.trim()) {
    throw new Error("Name is required");
  }

  const email = data.email?.trim()?.toLowerCase();
  if (
    !email ||
    email.indexOf("@") <= 0 ||
    email.lastIndexOf(".") <= email.indexOf("@") + 1 ||
    email.endsWith(".")
  ) {
    throw new Error("A valid email is required");
  }

  if (!data.password || data.password.length < 8) {
    throw new Error("Password must be at least 8 characters");
  }

  if (!VALID_ROLES.has(data.role)) {
    throw new Error("Invalid role");
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      name: data.name.trim(),
      email,
      password: hashedPassword,
      role: data.role,
    },
  });

  const { password: _password, ...safeUser } = user;
  return safeUser;
};

export const loginUser = async (data: {
  email: string;
  password: string;
}) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(data.password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      email: user.email,
    },
    JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );

  const { password: _password, ...safeUser } = user;
  return {
    token,
    user: safeUser,
  };
};