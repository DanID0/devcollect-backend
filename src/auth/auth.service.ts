import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { UpdateAuthDto } from './dto/update-auth.dto.js';
import { UserService } from '../user/user.service.js';
import { compare, hash } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private userSevice: UserService) {}

  async validateUser(identifier: string, password: string) {
    // The login guard runs before ValidationPipe, so the types are checked here.
    if (typeof identifier !== 'string' || typeof password !== 'string') {
      throw new UnauthorizedException('Invalid credentials');
    }
    const user = await this.userSevice.findByUsernameOrEmail(identifier.trim());
    if (!user) {
      // Takes as long as compare(), so the response time does not reveal that the user is missing
      await hash(password, 10);
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordMatch = await compare(password, user.passwordHashed);
    if (!isPasswordMatch) throw new UnauthorizedException('Invalid credentials');

    return { id: user.id };
  }
  create(createAuthDto: CreateAuthDto) {
    return 'This action adds a new auth';
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
