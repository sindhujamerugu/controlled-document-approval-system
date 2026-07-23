import prisma from "../config/prisma.js";

export const createDocument = async (
  data: {
    title: string;
    content: string;
  },
  authorId: number
) => {
  return await prisma.$transaction(async (tx) => {
    const document = await tx.document.create({
      data: {
        title: data.title,
        content: data.content,
        authorId,
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: document.id,
        userId: authorId,
        action: "CREATE",
      },
    });

    return document;
  });
};

export const getAllDocuments = async () => {
  return await prisma.document.findMany({
    include: {
      author: true,
    },
  });
};

export const getDocumentById = async (id: number) => {
  return await prisma.document.findUnique({
    where: {
      id,
    },
    include: {
      author: true,
    },
  });
};

export const updateDocument = async (
  id: number,
  data: {
    title: string;
    content: string;
  },
  userId: number
) => {
  const document = await prisma.document.findUnique({
    where: { id },
  });

  if (!document) {
    throw new Error("Document not found");
  }

  if (document.authorId !== userId) {
    throw new Error("You can only edit your own documents");
  }

  if (document.status !== "DRAFT" && document.status !== "REJECTED") {
    throw new Error("Only Draft or Rejected documents can be edited");
  }

  return await prisma.$transaction(async (tx) => {
    const updatedDocument = await tx.document.update({
      where: {
        id,
      },
      data: {
        title: data.title,
        content: data.content,
        version: {
          increment: 1,
        },
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: id,
        userId: updatedDocument.authorId,
        action: "UPDATE",
      },
    });

    return updatedDocument;
  });
};

export const submitDocument = async (id: number, userId: number) => {
  const existing = await prisma.document.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Document not found");
  }

  if (existing.authorId !== userId) {
    throw new Error("You can only submit your own documents");
  }

  if (existing.status !== "DRAFT" && existing.status !== "REJECTED") {
    throw new Error("Only Draft or Rejected documents can be submitted");
  }

  return await prisma.$transaction(async (tx) => {
    const document = await tx.document.update({
      where: {
        id,
      },
      data: {
        status: "SUBMITTED",
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: id,
        userId,
        action: "SUBMIT",
      },
    });

    return document;
  });
};
export const approveDocument = async (id: number, userId: number) => {
  const existing = await prisma.document.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Document not found");
  }

  if (existing.status !== "SUBMITTED") {
    throw new Error("Only Submitted documents can be approved");
  }

  return await prisma.$transaction(async (tx) => {
    const document = await tx.document.update({
      where: {
        id,
      },
      data: {
        status: "APPROVED",
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: id,
        userId,
        action: "APPROVE",
      },
    });

    return document;
  });
};
export const rejectDocument = async (
  id: number,
  comment: string,
  userId: number
) => {
  const existing = await prisma.document.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Document not found");
  }

  if (existing.status !== "SUBMITTED") {
    throw new Error("Only Submitted documents can be rejected");
  }

  if (!comment.trim()) {
    throw new Error("Comment is required");
  }

  return await prisma.$transaction(async (tx) => {
    const document = await tx.document.update({
      where: {
        id,
      },
      data: {
        status: "REJECTED",
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: id,
        userId,
        action: "REJECT",
        comment,
      },
    });

    return document;
  });
};

export const publishDocument = async (id: number, userId: number) => {
  const existing = await prisma.document.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Document not found");
  }

  if (existing.status !== "APPROVED") {
    throw new Error("Only Approved documents can be published");
  }

  return await prisma.$transaction(async (tx) => {
    const document = await tx.document.update({
      where: {
        id,
      },
      data: {
        status: "PUBLISHED",
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: id,
        userId,
        action: "PUBLISH",
      },
    });

    return document;
  });
};


export const archiveDocument = async (id: number, userId: number) => {
  const existing = await prisma.document.findUnique({
    where: {
      id,
    },
  });

  if (!existing) {
    throw new Error("Document not found");
  }

  if (existing.status === "ARCHIVED") {
    throw new Error("Document is already archived");
  }

  return await prisma.$transaction(async (tx) => {
    const document = await tx.document.update({
      where: {
        id,
      },
      data: {
        status: "ARCHIVED",
      },
    });

    await tx.auditLog.create({
      data: {
        documentId: id,
        userId,
        action: "ARCHIVE",
      },
    });

    return document;
  });
};

export const createAuditLog = async (
  documentId: number,
  userId: number,
  action: string,
  comment?: string
) => {
  return await prisma.auditLog.create({
    data: {
      documentId,
      userId,
      action,
     comment: comment ?? null,
    },
  });
};
export const getAuditLogs = async () => {
  return await prisma.auditLog.findMany({
    include: {
      document: true,
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};