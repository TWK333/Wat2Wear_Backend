import { Controller, Post, Body } from '@nestjs/common';
import { MailService } from './mail.service';
import { CreateMailDto } from './dto/create-mail.dto';
import { successResponse } from '../helper/response';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @Post('forgot-password')
  async create(@Body() createMailDto: CreateMailDto) {
    return successResponse(
      await this.mailService.createPasswordResetEmail(createMailDto),
      'Password reset email sent successfully',
    );
  }
}
