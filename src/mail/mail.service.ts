import { Injectable } from '@nestjs/common';
import { CreateMailDto } from './dto/create-mail.dto';
import { UsersService } from '../users/users.service';
import * as path from 'path';
import * as fs from 'fs';
import { MailerService } from '@nestjs-modules/mailer/dist/mailer.service';
import { determinePath } from '../helper/determinePath';
import { ConfigService } from '@nestjs/config/dist/config.service';

@Injectable()
export class MailService {
  constructor(
    private readonly usersService: UsersService,
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {}

  async createPasswordResetEmail(createMailDto: CreateMailDto) {
    const { email, resetLink } = createMailDto;

    await this.usersService.findByEmailOrFail(email);

    const templatePath = path.join(
      determinePath(),
      'mail/template/reset-password.html',
    );

    const htmlContent = fs
      .readFileSync(templatePath, 'utf-8')
      .replace('{{resetLink}}', resetLink);

    return await this.mailerService.sendMail({
      to: email,
      subject: 'Reset your Wat2Wear password',
      html: htmlContent,
    });
  }
}
