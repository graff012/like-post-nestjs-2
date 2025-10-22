import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import {
  CreateAuthLoginDto,
  CreateAuthRegisterDto,
} from './dto/create-auth.dto';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { PrismaService } from '../core/database/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prismaService: PrismaService
  ) {}

  async register(createAuthRegisterDto: CreateAuthRegisterDto) {
    const hasUser = await this.prismaService.user.findUnique({
      where: {
        email: createAuthRegisterDto.email,
      },
    });

    if (hasUser) throw new ConflictException('username already exists');

    const hashedPass = await bcrypt.hash(createAuthRegisterDto.password, 12);
    const newUser = await this.prismaService.user.create({
      data: {
        ...createAuthRegisterDto,
        password: hashedPass,
      },
    });

    const token = this.jwtService.signAsync({ user_id: newUser.id });

    return token;
  }

  async login(createAuthLoginDto: CreateAuthLoginDto) {
    const hasUser = await this.prismaService.user.findFirst({
      where: { username: createAuthLoginDto.username },
    });

    if (!hasUser)
      throw new UnauthorizedException('username or password incorrect');

    const comparedPass = await bcrypt.compare(
      createAuthLoginDto.password,
      hasUser.password
    );

    if (!comparedPass)
      throw new UnauthorizedException('username or password is incorrect');

    const token = await this.jwtService.signAsync({ user_id: hasUser.id });

    return { token };
  }
}
