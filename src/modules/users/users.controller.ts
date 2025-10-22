import { Controller, Get, Param, SetMetadata, UseGuards } from '@nestjs/common';
import { UserService } from './users.service';
import { AuthGuard } from '../common/guard/auth.guard';
import { RoleGuard } from '../common/guard/role.guard';

@Controller('users')
@UseGuards(AuthGuard, RoleGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @SetMetadata('roles', ['admin', 'user', 'superadmin'])
  async getAllUsers() {
    return await this.userService.getAllUsers();
  }

  @Get(':id')
  // this statement is for exceptional interceptors, which is the global interceptor does not work for this handler
  @SetMetadata('isFreeResponse', true)
  async getUserById(@Param('id') id: number) {
    return this.userService.getUserById(+id);
  }
}
