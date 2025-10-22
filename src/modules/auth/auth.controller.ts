import { Body, Controller, Post, Res, SetMetadata } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  CreateAuthLoginDto,
  CreateAuthRegisterDto,
} from './dto/create-auth.dto';
import { Response } from 'express';

@Controller('auth')
@SetMetadata('isPublic', true)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  async register(
    @Body() createAuthRegisterDto: CreateAuthRegisterDto,
    @Res({ passthrough: true }) res: Response
  ) {
    const token = await this.authService.register(createAuthRegisterDto);
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 1.1 * 60 * 60 * 1000,
      secure: true, // support https
      sameSite: 'strict',
    });

    return token;
  }

  @Post('/login')
  login(
    @Body() createAuthLoginDto: CreateAuthLoginDto,
    @Res({ passthrough: true }) res: Response
  ) {
    const token = this.authService.login(createAuthLoginDto);
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 1.1 * 60 * 60 * 1000,
      secure: true,
    });

    return token;
  }
}
