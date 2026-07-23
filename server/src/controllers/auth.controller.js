import { registerUser, loginUser } from "../services/auth.service.js";
export const register = async (req, res) => {
    try {
        const user = await registerUser(req.body);
        res.status(201).json(user);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
export const login = async (req, res) => {
    try {
        const result = await loginUser(req.body);
        res.status(200).json(result);
    }
    catch (error) {
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
//# sourceMappingURL=auth.controller.js.map