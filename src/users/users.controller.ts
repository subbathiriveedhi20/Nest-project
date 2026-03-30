/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { UsersServices } from './users.service';

@Controller('users')
export class UsersController {
  @Get()
  getUsers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(10), ParseIntPipe) page: number,
    @Query('gender') gender?: string,
  ) {
    const usersService = new UsersServices();
    let users = usersService.getAllUsers();

    if (gender) {
      users = users.filter((u) => u.gender === gender);
    }

    // Pagination logic
    const start = (page - 1) * limit;
    const end = start + limit;

    return users.slice(start, end);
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
  getUserById(@Param('id', ParseIntPipe) id: any) {
    const usersService = new UsersServices();
    return usersService.getUserById(id);
  }
}
