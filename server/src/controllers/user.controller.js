import { createUser } from "../services/user.service.js";
export const registerUser = async (req, res) => {
    try {
        const user = await createUser(req.body);
        res.status(201).json(user);
    }
    catch (error) {
        console.error(error); // <-- Add this line
        res.status(500).json({
            message: "Failed to create user",
        });
    }
};
//# sourceMappingURL=user.controller.js.map