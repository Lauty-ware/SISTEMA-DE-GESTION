"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(id, email, name, passwordHash, subscriptionId, createdAt, updatedAt) {
        this.id = id;
        this.email = email;
        this.name = name;
        this.passwordHash = passwordHash;
        this.subscriptionId = subscriptionId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    updateProfile(name) {
        this.name = name;
        this.updatedAt = new Date();
    }
    assignSubscription(subscriptionId) {
        this.subscriptionId = subscriptionId;
        this.updatedAt = new Date();
    }
}
exports.User = User;
