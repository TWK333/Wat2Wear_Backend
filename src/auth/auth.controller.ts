import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guard/local-auth.guard';
import { JWTAuthGuard } from './guard/jwt-auth.guard';
import { successResponse } from '../helper/response';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { JWTResetGuard } from './guard/jwt-reset.guard';
import { GoogleLoginDto } from './dto/google-login.dto';
import { FacebookLoginDto } from './dto/facebook-login.dto';
import { JWTRefreshGuard } from './guard/jwt-refresh.guard';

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

  @Post('refresh')
  @UseGuards(JWTRefreshGuard)
  async refreshToken(@Req() req) {
    return successResponse(
      await this.authService.refreshToken(req.user),
      'Token refreshed successfully',
    );
  }

  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return successResponse(
      await this.authService.forgotPassword(forgotPasswordDto),
      'Password reset email sent',
    );
  }

  @Post('reset-password')
  @UseGuards(JWTResetGuard)
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto, @Req() req) {
    return successResponse(
      await this.authService.resetPassword(
        resetPasswordDto,
        +req.user['userId'],
      ),
      'Password reset successfully',
    );
  }

  @Post('logout')
  @UseGuards(JWTAuthGuard)
  async logout(@Req() req) {
    return successResponse(
      await this.authService.logout(+req.user['userId']),
      'Logout successful',
    );
  }

  @Post('google/login')
  async googleLogin(@Body() googleLoginDto: GoogleLoginDto) {
    return successResponse(
      await this.authService.googleLogin(googleLoginDto),
      'Google login successful',
    );
  }

  @Post('facebook/login')
  async facebookLogin(@Body() facebookLoginDto: FacebookLoginDto) {
    return successResponse(
      await this.authService.facebookLogin(facebookLoginDto),
      'Facebook login successful',
    );
  }
}
