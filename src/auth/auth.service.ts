import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';
import { ConfigService } from '@nestjs/config/dist/config.service';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { handleErrorResponse } from '../helper/errorResponse';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async hashPassword(password: string) {
    const salt = await bcrypt.genSalt(12);
    return await bcrypt.hash(password, salt);
  }

  async comparePassword(plainPassword: string, hashedPassword: string) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  async validateUser(loginDto: LoginDto): Promise<any> {
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordMatch = await this.comparePassword(
      loginDto.password,
      user.password,
    );

    if (!isPasswordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password, ...result } = user;

    return result;
  }

  async login(user: User) {
    if (!user) {
      throw new NotFoundException('User not found or invalid credentials');
    }

    const accessToken = await this.generateJwtToken(user.id);
    const refreshToken = await this.generateRefreshToken(user.id);

    // Save refresh token to user
    await this.usersService.updateRefreshToken(user.id, refreshToken);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        imageUrl: user.imageUrl,
      },
    };
  }

  private async generateJwtToken(userId: number) {
    const payload = { sub: userId };
    return await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('Auth.jwtSecret'),
      expiresIn: this.configService.get<string>('Auth.jwtExpiration'),
    });
  }

  private async generateRefreshToken(userId: number) {
    const payload = { sub: userId, type: 'refresh' };
    return await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('Auth.jwtRefreshSecret'),
      expiresIn: this.configService.get<string>('Auth.jwtRefreshExpiration'),
    });
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    try {
      const payload = await this.jwtService.verifyAsync(
        refreshTokenDto.refreshToken,
        {
          secret: this.configService.get<string>('Auth.jwtRefreshSecret'),
        },
      );

      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid token type');
      }

      const user = await this.usersService.findOneOrFail(payload.sub);

      // Check if the refresh token matches the one stored and exists in the database
      if (
        !user.refreshToken ||
        user.refreshToken !== refreshTokenDto.refreshToken
      ) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const newAccessToken = await this.generateJwtToken(user.id);
      const newRefreshToken = await this.generateRefreshToken(user.id);

      // Update refresh token in database
      await this.usersService.updateRefreshToken(user.id, newRefreshToken);

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          imageUrl: user.imageUrl,
        },
      };
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  async logout(userId: number) {
    await this.usersService.updateRefreshToken(userId, null);

    return null;
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    if (registerDto.password !== registerDto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const hashedPassword = await this.hashPassword(registerDto.password);

    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    const accessToken = await this.generateJwtToken(user.id);
    const refreshToken = await this.generateRefreshToken(user.id);

    // Save refresh token to user
    await this.usersService.updateRefreshToken(user.id, refreshToken);

    return {
      ...user,
      accessToken,
      refreshToken,
    };
  }
}
