export declare const createUser: (data: {
    name: string;
    email: string;
    password: string;
    role: string;
}) => Promise<{
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    createdAt: Date;
}>;
//# sourceMappingURL=user.service.d.ts.map