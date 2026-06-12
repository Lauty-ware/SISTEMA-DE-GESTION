export class UserId {
  private readonly value: string;

  constructor(value?: string) {
    const candidate = value?.trim();

    if (!candidate) {
      this.value = `user_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      return;
    }

    this.value = candidate;
  }

  public getValue(): string {
    return this.value;
  }
}
