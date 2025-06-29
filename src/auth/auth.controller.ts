import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guard/local-auth.guard';
import { successResponse } from '../helper/response';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @UseGuards(LocalAuthGuard)
  async login(@Req() req) {
    return successResponse(
      await this.authService.login(req.user),
      'Login successful',
    );
  }

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return successResponse(
      await this.authService.register(registerDto),
      'Registration successful',
    );
  }
}
