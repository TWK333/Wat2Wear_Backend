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
import { Token } from './enums/token.enum';
import { MailService } from '../mail/mail.service';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { GoogleLoginDto } from './dto/google-login.dto';
import { OAuth2Client } from 'google-auth-library';
import { UploadService } from '../upload/upload.service';
import { downloadImageAsBuffer } from '../helper/downloadImageAsBuffer';
import { FacebookLoginDto } from './dto/facebook-login.dto';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';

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
    private readonly httpService: HttpService,
  ) {}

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

    return await this.attachTokens(user);
  }

  async login(user: User) {
    if (!user) {
      throw new NotFoundException('User not found or invalid credentials');
    }

    return await this.attachTokens(user);
  }

  async googleLogin(googleLoginDto: GoogleLoginDto) {
    const payload = await this.validateGoogleToken(
      googleLoginDto.googleIdToken,
    );

    let user = await this.usersService.findByEmail(payload.email);

    // If user does not exist, create a new one
    if (!user) {
      user = await this.createSocialUser(
        payload.email,
        payload.name,
        payload.picture,
      );
    }

    return await this.attachTokens(user);
  }

  async facebookLogin(facebookLoginDto: FacebookLoginDto) {
    const facebookUser = await this.validateFacebookToken(
      facebookLoginDto.facebookToken,
    );

    let user = await this.usersService.findByEmail(facebookUser.email);

    // If user does not exist, create a new one
    if (!user) {
      user = await this.createSocialUser(
        facebookUser.email,
        facebookUser.name,
        facebookUser.picture.data.url,
      );
    }

    return await this.attachTokens(user);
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

    return await this.attachTokens(user);
  }

  async logout(userId: number) {
    await this.usersService.updateRefreshToken(userId, null);

    return null;
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.usersService.findByEmailOrFail(
      forgotPasswordDto.email,
    );

    const resetToken = await this.generateToken(user.id, Token.RESET);

    const resetLink = `${this.configService.get('appDeepLink')}reset-password?token=${resetToken}`;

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

  async hashPassword(password: string) {
    const salt = await bcrypt.genSalt(12);
    return await bcrypt.hash(password, salt);
  }

  async comparePassword(plainPassword: string, hashedPassword: string) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  private async validateGoogleToken(googleToken: string) {
    const ticket = await this.oauthClient.verifyIdToken({
      idToken: googleToken,
      audience: this.configService.get<string>('Google.clientId'),
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw new UnauthorizedException('Invalid Google ID token');
    }

    return payload;
  }

  private async validateFacebookToken(facebookToken: string) {
    const appId = this.configService.get<string>('Facebook.appId');
    const appSecret = this.configService.get<string>('Facebook.appSecret');
    const appAccessToken = `${appId}|${appSecret}`;

    const { data: debugToken } = await firstValueFrom(
      this.httpService.get('https://graph.facebook.com/debug_token', {
        params: {
          input_token: facebookToken,
          access_token: appAccessToken,
        },
      }),
    );

    if (!debugToken?.data?.is_valid) {
      throw new UnauthorizedException('Invalid Facebook token');
    }

    const { data: fbUser } = await firstValueFrom(
      this.httpService.get('https://graph.facebook.com/me', {
        params: {
          access_token: facebookToken,
          fields: 'id,name,email,picture',
        },
      }),
    );

    return fbUser;
  }

  private async attachTokens(user: User) {
    const accessToken = await this.generateToken(user.id, Token.JWT);
    const refreshToken = await this.generateToken(user.id, Token.REFRESH);

    await this.usersService.updateRefreshToken(user.id, refreshToken);

    return {
      ...user,
      accessToken,
      refreshToken,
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

  private async createSocialUser(
    email: string,
    name: string,
    pictureUrl: string,
  ) {
    // Convert the Profile Image Url to Buffer first
    const image = await downloadImageAsBuffer(pictureUrl, name);
    // Upload the Image into the Storage
    const uploadedImage = await this.uploadService.uploadImage(
      [image],
      User.path_name,
    );

    return await this.usersService.create({
      email,
      name,
      imageUrl: uploadedImage.imageUrl,
      imageFileId: uploadedImage.imageFileId,
    });
  }
}
