"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserId = void 0;
class UserId {
    constructor(value) {
        const candidate = value?.trim();
        if (!candidate) {
            this.value = `user_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
            return;
        }
        this.value = candidate;
    }
    getValue() {
        return this.value;
    }
}
exports.UserId = UserId;
