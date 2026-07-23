import { createDocument, getAllDocuments, getDocumentById, updateDocument, submitDocument, approveDocument, rejectDocument, publishDocument, archiveDocument, getAuditLogs, } from "../services/document.service.js";
export const create = async (req, res) => {
    try {
        const authorId = req.user?.id;
        if (!authorId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await createDocument(req.body, authorId);
        res.status(201).json(document);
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
export const getAll = async (req, res) => {
    try {
        const documents = await getAllDocuments();
        res.status(200).json(documents);
    }
    catch {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
export const getById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const document = await getDocumentById(id);
        if (!document) {
            return res.status(404).json({
                message: "Document not found",
            });
        }
        res.status(200).json(document);
    }
    catch {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
export const update = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await updateDocument(id, req.body, userId);
        res.status(200).json(document);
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
export const submit = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await submitDocument(id, userId);
        res.status(200).json(document);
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
export const approve = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await approveDocument(id, userId);
        res.status(200).json(document);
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
export const reject = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await rejectDocument(id, req.body.comment, userId);
        res.status(200).json(document);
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
export const publish = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await publishDocument(id, userId);
        res.status(200).json(document);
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
export const archive = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const document = await archiveDocument(id, userId);
        res.status(200).json(document);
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
export const auditLogs = async (req, res) => {
    try {
        const logs = await getAuditLogs();
        res.status(200).json(logs);
    }
    catch {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
//# sourceMappingURL=document.controller.js.map