import prisma from "../config/prisma.js";
export const createUser = async (data) => {
    return await prisma.user.create({
        data,
    });
};
//# sourceMappingURL=user.service.js.map