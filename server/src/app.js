import cors from "cors";
import express from "express";
import userRoutes from "./routes/user.routes.js";
import documentRoutes from "./routes/document.routes.js";
import authRoutes from "./routes/auth.routes.js";
const app = express();
app.use(cors());
// JSON parser MUST come first
app.use(express.json());
app.use("/users", userRoutes);
app.use("/auth", authRoutes);
app.use("/documents", documentRoutes);
app.get("/", (req, res) => {
    res.send("Controlled Document Approval System API");
});
export default app;
//# sourceMappingURL=app.js.map