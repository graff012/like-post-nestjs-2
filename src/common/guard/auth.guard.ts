import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) throw new ForbiddenException('No authorization header');

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer' || !token) {
      throw new ForbiddenException('Invalid authorization header format');
    }

    const handlerClass = context.getClass();
    const handler = context.getHandler();
    const isPublic = this.reflector.get('isPublic', handlerClass);

    // this one is for handler not class itself

    // const isPublicBoth = this.reflector.getAllAndOverride('isPublic', {
    //   handlerClass,
    //   handler,
    // });

    if (isPublic) return true;

    try {
      const { user_id } = await this.jwtService.verifyAsync(token);
      request.userId = user_id;

      return true;
    } catch (err) {
      console.error(err);
      throw new ForbiddenException('Token invalid');
    }
  }
}
