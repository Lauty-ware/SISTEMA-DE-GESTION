import { User } from '../../domain/entities/User';
import { Email } from '../../domain/value-objects/Email';
import { UserId } from '../../domain/value-objects/UserId';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { IPasswordHasher } from '../ports/IPasswordHasher';

export class CreateUserUseCase {
  constructor(
    private userRepository: IUserRepository,
    private passwordHasher: IPasswordHasher
  ) {}

  async execute(input: CreateUserInput): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(new Email(input.email));
    
    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await this.passwordHasher.hash(input.password);
    const user = new User(
      new UserId(),
      new Email(input.email),
      input.name,
      hashedPassword,
      null,
      new Date(),
      new Date()
    );

    await this.userRepository.save(user);
    return user;
  }
}

interface CreateUserInput {
  email: string;
  password: string;
  name: string;
}