import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiConsumes } from '@nestjs/swagger';
import { successResponse } from '../helper/response';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiConsumes('application/x-www-form-urlencoded')
  create(@Body() createUserDto: CreateUserDto) {
    return successResponse(
      this.usersService.create(createUserDto),
      'User created successfully',
    );
  }

  @Get()
  findAll() {
    return successResponse(
      this.usersService.findAll(),
      'Users retrieved successfully',
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return successResponse(
      this.usersService.findOne(+id),
      'User retrieved successfully',
    );
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.usersService.update(+id, updateUserDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.usersService.remove(+id);
  // }
}
