import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
export const registerUser = async (data) => {
    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
        where: {
            email: data.email,
        },
    });
    if (existingUser) {
        throw new Error("Email already exists");
    }
    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);
    // Save user
    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role,
        },
    });
    const { password: _password, ...safeUser } = user;
    return safeUser;
};
import jwt from "jsonwebtoken";
export const loginUser = async (data) => {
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
    const token = jwt.sign({
        id: user.id,
        role: user.role,
        email: user.email,
    }, process.env.JWT_SECRET || "mysecretkey", {
        expiresIn: "1d",
    });
    const { password: _password, ...safeUser } = user;
    return {
        token,
        user: safeUser,
    };
};
//# sourceMappingURL=auth.service.js.map