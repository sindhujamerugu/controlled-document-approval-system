import bcrypt from "bcrypt";
import prisma from "../config/prisma.js";

const VALID_ROLES = new Set(["AUTHOR", "REVIEWER", "ADMIN", "VIEWER"]);

export const createUser = async (data: {
  name: string;
  email: string;
  password: string;
  role: string;
}) => {
  if (!VALID_ROLES.has(data.role)) {
    throw new Error("Invalid role");
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    },
  });

  const { password, ...safeUser } = user;
  return safeUser;
};