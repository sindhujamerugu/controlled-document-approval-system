export declare const registerUser: (data: {
    name: string;
    email: string;
    password: string;
    role: "AUTHOR" | "REVIEWER" | "ADMIN" | "VIEWER";
}) => Promise<{
    id: number;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
}>;
export declare const loginUser: (data: {
    email: string;
    password: string;
}) => Promise<{
    token: string;
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
        createdAt: Date;
    };
}>;
//# sourceMappingURL=auth.service.d.ts.map