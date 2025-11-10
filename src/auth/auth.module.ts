import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from '../users/users.module';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategy/local.strategy';
import { JwtStrategy } from './strategy/jwt.strategy';
import { MailModule } from '../mail/mail.module';
import { OAuth2Client } from 'google-auth-library';
import { UploadModule } from '../upload/upload.module';
import { HttpModule } from '@nestjs/axios';
import { JwtResetStrategy } from './strategy/jwt-reset.strategy';
import { JwtRefreshStrategy } from './strategy/jwt-refresh.strategy';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('Auth.jwtSecret'),
        signOptions: {
          expiresIn: configService.get('Auth.jwtExpiration'),
        },
      }),
    }),
    UsersModule,
    MailModule,
    ConfigModule,
    PassportModule,
    UploadModule,
    HttpModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    JwtResetStrategy,
    JwtRefreshStrategy,
    {
      provide: 'GOOGLE_OAUTH_CLIENT',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const clientId = configService.get<string>('Google.clientId');
        return new OAuth2Client(clientId);
      },
    },
  ],
  exports: [AuthService],
})
export class AuthModule {}
