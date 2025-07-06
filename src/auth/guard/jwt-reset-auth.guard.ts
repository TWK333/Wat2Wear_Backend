import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JWTResetAuthGuard extends AuthGuard('jwt-reset') {}
