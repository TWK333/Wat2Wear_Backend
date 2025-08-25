import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseInterceptors,
  UploadedFile,
  Req,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiConsumes } from '@nestjs/swagger';
import { successResponse } from '../helper/response';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateImageFilesValidationPipe } from '../pipes/update-image-files-validation.pipe';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';

@Controller('users')
@UseGuards(JWTAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiConsumes('application/x-www-form-urlencoded')
  async create(@Body() createUserDto: CreateUserDto) {
    return successResponse(
      await this.usersService.create(createUserDto),
      'User created successfully',
    );
  }

  @Get()
  async findAll() {
    return successResponse(
      await this.usersService.findAll(),
      'Users retrieved successfully',
    );
  }

  @Get('/profiles')
  async findOne(@Req() req) {
    return successResponse(
      await this.usersService.findOne(+req.user['userId']),
      'User retrieved successfully',
    );
  }

  @Patch()
  @UseInterceptors(FileInterceptor('image'))
  update(
    @Req() req,
    @UploadedFile(UpdateImageFilesValidationPipe)
    image?: Express.Multer.File,
    @Body() updateUserDto?: UpdateUserDto,
  ) {
    return this.usersService.update(+req.user['userId'], image, updateUserDto);
  }

  @Delete('delete-account')
  @UseGuards(JWTAuthGuard)
  async deleteAccount(@Req() req) {
    return successResponse(
      await this.usersService.remove(+req.user['userId']),
      'Account deleted successfully',
    );
  }
}
