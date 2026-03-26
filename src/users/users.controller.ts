import { Controller, Get, Param, Post } from '@nestjs/common';
import { UsersServices } from './users.service';

@Controller('users')
export class UsersController {
  @Get()
  getUsers() {
    const usersService = new UsersServices();
    return usersService.getAllUsers();
  }

  @Post()
  createUsers() {
    const user = {
      id: 3,
      name: 'joe',
      age: 26,
      gender: 'male',
      isMarried: false,
    };
    const usersService = new UsersServices();
    usersService.createUser(user);
    return 'User has been added';
  }

  @Get(':id')
  getUserById(@Param('id') id: any) {
    const usersService = new UsersServices();
    return usersService.getUserById(+id);
  }
}
