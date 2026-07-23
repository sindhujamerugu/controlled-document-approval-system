import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import {
  create,
  getAll,
  getById,
  update,
  submit,
  approve,
  reject,
  publish,
  archive,
  auditLogs,
} from "../controllers/document.controller.js";
const router = Router();

router.use(authenticate);

router.post("/", authorize("AUTHOR"), create);

router.get("/", getAll);
router.get("/audit", auditLogs);
router.get("/:id", getById);

router.put("/:id", authorize("AUTHOR"), update);

router.post("/:id/submit", authorize("AUTHOR"), submit);

router.post("/:id/approve", authorize("REVIEWER", "ADMIN"), approve);

router.post("/:id/reject", authorize("REVIEWER", "ADMIN"), reject);

router.post("/:id/publish", authorize("ADMIN"), publish);

router.post("/:id/archive", authorize("ADMIN"), archive);
export default router;