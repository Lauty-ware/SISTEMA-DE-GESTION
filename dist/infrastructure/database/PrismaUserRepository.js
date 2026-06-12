"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const User_1 = require("../../domain/entities/User");
const UserId_1 = require("../../domain/value-objects/UserId");
const Email_1 = require("../../domain/value-objects/Email");
class PrismaUserRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async save(user) {
        await this.prisma.user.upsert({
            where: { id: user.id.getValue() },
            update: {
                name: user.name,
                email: user.email.getValue(),
                passwordHash: user.passwordHash,
                updatedAt: user.updatedAt
            },
            create: {
                id: user.id.getValue(),
                name: user.name,
                email: user.email.getValue(),
                passwordHash: user.passwordHash,
                subscriptionId: user.subscriptionId,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });
    }
    async findById(id) {
        const user = await this.prisma.user.findUnique({
            where: { id: id.getValue() }
        });
        if (!user)
            return null;
        return new User_1.User(new UserId_1.UserId(user.id), new Email_1.Email(user.email), user.name, user.passwordHash, user.subscriptionId, user.createdAt, user.updatedAt);
    }
    async findByEmail(email) {
        const user = await this.prisma.user.findUnique({
            where: { email: email.getValue() }
        });
        if (!user)
            return null;
        return new User_1.User(new UserId_1.UserId(user.id), new Email_1.Email(user.email), user.name, user.passwordHash, user.subscriptionId, user.createdAt, user.updatedAt);
    }
    async findAll() {
        const users = await this.prisma.user.findMany();
        return users.map(user => new User_1.User(new UserId_1.UserId(user.id), new Email_1.Email(user.email), user.name, user.passwordHash, user.subscriptionId, user.createdAt, user.updatedAt));
    }
    async delete(id) {
        await this.prisma.user.delete({
            where: { id: id.getValue() }
        });
    }
}
exports.PrismaUserRepository = PrismaUserRepository;
