import {
  BadRequestException,
  ConflictException,
  Inject,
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
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { Token } from './enum/token.enum';
import { MailService } from '../mail/mail.service';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { GoogleLoginDto } from './dto/google-login.dto';
import { OAuth2Client } from 'google-auth-library';
import { UploadService } from '../upload/upload.service';
import { downloadImageAsBuffer } from '../helper/downloadImageAsBuffer';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
    @Inject('GOOGLE_OAUTH_CLIENT')
    private readonly oauthClient: OAuth2Client,
    private readonly uploadService: UploadService,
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

    const accessToken = await this.generateToken(user.id, Token.JWT);
    const refreshToken = await this.generateToken(user.id, Token.REFRESH);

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

  private async generateToken(userId: number, type: Token) {
    let secret: string;
    let expiration: string;
    if (type === Token.JWT) {
      secret = this.configService.get<string>('Auth.jwtSecret');
      expiration = this.configService.get<string>('Auth.jwtExpiration');
    } else if (type === Token.REFRESH) {
      secret = this.configService.get<string>('Auth.jwtRefreshSecret');
      expiration = this.configService.get<string>('Auth.jwtRefreshExpiration');
    } else if (type === Token.RESET) {
      secret = this.configService.get<string>('Auth.jwtResetSecret');
      expiration = this.configService.get<string>('Auth.jwtResetExpiration');
    } else {
      throw new BadRequestException('Invalid token type');
    }

    const payload: any = { sub: userId };

    // Add type to payload only if it's not 'jwt'
    if (type !== Token.JWT) {
      payload.type = type;
    }

    return await this.jwtService.signAsync(payload, {
      secret: secret,
      expiresIn: expiration,
    });
  }

  private async validateToken(token: string, type: Token) {
    try {
      let secret: string;

      if (type === Token.JWT) {
        secret = this.configService.get<string>('Auth.jwtSecret');
      } else if (type === Token.REFRESH) {
        secret = this.configService.get<string>('Auth.jwtRefreshSecret');
      } else if (type === Token.RESET) {
        secret = this.configService.get<string>('Auth.jwtResetSecret');
      } else {
        throw new BadRequestException('Invalid token type');
      }

      const payload = await this.jwtService.verifyAsync(token, {
        secret: secret,
      });
      return payload;
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    const payload = await this.validateToken(
      refreshTokenDto.refreshToken,
      Token.REFRESH,
    );

    if (payload.type !== Token.REFRESH) {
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

    const newAccessToken = await this.generateToken(user.id, Token.JWT);
    const newRefreshToken = await this.generateToken(user.id, Token.REFRESH);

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

    const accessToken = await this.generateToken(user.id, Token.JWT);
    const refreshToken = await this.generateToken(user.id, Token.REFRESH);

    // Save refresh token to user
    await this.usersService.updateRefreshToken(user.id, refreshToken);

    return {
      ...user,
      accessToken,
      refreshToken,
    };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.usersService.findByEmailOrFail(
      forgotPasswordDto.email,
    );

    const resetToken = await this.generateToken(user.id, Token.RESET);

    const resetLink = `wat2wear://reset-password?token=${resetToken}`;

    // Send email with reset token
    return await this.mailService.createPasswordResetEmail({
      email: user.email,
      resetLink,
    });
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto, userId: number) {
    if (resetPasswordDto.newPassword !== resetPasswordDto.newConfirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }
    const user = await this.usersService.findOneOrFail(userId);

    const newPassword = {
      password: resetPasswordDto.newPassword,
    };

    return await this.usersService.update(user.id, undefined, newPassword);
  }

  async googleLogin(googleLoginDto: GoogleLoginDto) {
    const ticket = await this.oauthClient.verifyIdToken({
      idToken: googleLoginDto.googleId,
      audience: this.configService.get<string>('Google.clientId'),
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw new UnauthorizedException('Invalid Google ID token');
    }

    let user = await this.usersService.findByEmail(payload.email);

    // If user does not exist, create a new one
    if (!user) {
      // Convert the Profile Image Url to Buffer first
      const image = await downloadImageAsBuffer(payload);

      // Upload the Image into the Storage
      const uploadedImage = await this.uploadService.uploadImage(
        [image],
        User.path_name,
      );

      user = await this.usersService.create({
        email: payload.email,
        name: payload.name,
        imageUrl: uploadedImage.imageUrl,
        imageFileId: uploadedImage.imageFileId,
      });
    }

    const accessToken = await this.generateToken(user.id, Token.JWT);
    const refreshToken = await this.generateToken(user.id, Token.REFRESH);

    await this.usersService.updateRefreshToken(user.id, refreshToken);

    return {
      ...user,
      accessToken,
      refreshToken,
    };
  }
}
