export declare const createDocument: (data: {
    title: string;
    content: string;
}, authorId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const getAllDocuments: () => Promise<({
    author: {
        id: number;
        name: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
    };
} & {
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
})[]>;
export declare const getDocumentById: (id: number) => Promise<({
    author: {
        id: number;
        name: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
    };
} & {
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}) | null>;
export declare const updateDocument: (id: number, data: {
    title: string;
    content: string;
}, userId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const submitDocument: (id: number, userId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const approveDocument: (id: number, userId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const rejectDocument: (id: number, comment: string, userId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const publishDocument: (id: number, userId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const archiveDocument: (id: number, userId: number) => Promise<{
    id: number;
    title: string;
    content: string;
    status: string;
    version: number;
    createdAt: Date;
    updatedAt: Date;
    authorId: number;
}>;
export declare const createAuditLog: (documentId: number, userId: number, action: string, comment?: string) => Promise<{
    id: number;
    action: string;
    comment: string | null;
    createdAt: Date;
    documentId: number;
    userId: number;
}>;
export declare const getAuditLogs: () => Promise<({
    document: {
        id: number;
        title: string;
        content: string;
        status: string;
        version: number;
        createdAt: Date;
        updatedAt: Date;
        authorId: number;
    };
    user: {
        id: number;
        name: string;
        email: string;
        password: string;
        role: string;
        createdAt: Date;
    };
} & {
    id: number;
    action: string;
    comment: string | null;
    createdAt: Date;
    documentId: number;
    userId: number;
})[]>;
//# sourceMappingURL=document.service.d.ts.map