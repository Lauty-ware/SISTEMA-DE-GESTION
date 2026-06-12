import { PrismaClient } from '@prisma/client';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { User } from '../../domain/entities/User';
import { UserId } from '../../domain/value-objects/UserId';
import { Email } from '../../domain/value-objects/Email';

export class PrismaUserRepository implements IUserRepository {
  constructor(private prisma: PrismaClient) {}

  async save(user: User): Promise<void> {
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

  async findById(id: UserId): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { id: id.getValue() }
    });
    
    if (!user) return null;
    
    return new User(
      new UserId(user.id),
      new Email(user.email),
      user.name,
      user.passwordHash,
      user.subscriptionId,
      user.createdAt,
      user.updatedAt
    );
  }

  async findByEmail(email: Email): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email: email.getValue() }
    });
    
    if (!user) return null;
    
    return new User(
      new UserId(user.id),
      new Email(user.email),
      user.name,
      user.passwordHash,
      user.subscriptionId,
      user.createdAt,
      user.updatedAt
    );
  }

  async findAll(): Promise<User[]> {
    const users = await this.prisma.user.findMany();
    return users.map(user => new User(
      new UserId(user.id),
      new Email(user.email),
      user.name,
      user.passwordHash,
      user.subscriptionId,
      user.createdAt,
      user.updatedAt
    ));
  }

  async delete(id: UserId): Promise<void> {
    await this.prisma.user.delete({
      where: { id: id.getValue() }
    });
  }
}
