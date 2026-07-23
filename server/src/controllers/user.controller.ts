import type { Request, Response } from "express";
import { createUser } from "../services/user.service.js";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const user = await createUser(req.body);

    res.status(201).json(user);
  } catch (error) {
    console.error(error);   // <-- Add this line

    res.status(500).json({
      message: "Failed to create user",
    });
  }
};