import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { registerUser } from "../controllers/user.controller.js";

const router = Router();

router.use(authenticate);
router.post("/", authorize("ADMIN"), registerUser);

export default router;