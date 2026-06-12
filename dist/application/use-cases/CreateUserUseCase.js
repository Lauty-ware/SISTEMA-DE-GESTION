"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserUseCase = void 0;
const User_1 = require("../../domain/entities/User");
const Email_1 = require("../../domain/value-objects/Email");
const UserId_1 = require("../../domain/value-objects/UserId");
class CreateUserUseCase {
    constructor(userRepository, passwordHasher) {
        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
    }
    async execute(input) {
        const existingUser = await this.userRepository.findByEmail(new Email_1.Email(input.email));
        if (existingUser) {
            throw new Error('User already exists');
        }
        const hashedPassword = await this.passwordHasher.hash(input.password);
        const user = new User_1.User(new UserId_1.UserId(), new Email_1.Email(input.email), input.name, hashedPassword, null, new Date(), new Date());
        await this.userRepository.save(user);
        return user;
    }
}
exports.CreateUserUseCase = CreateUserUseCase;
