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
  Query,
} from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';
import { successResponse } from '../helper/response';

@Controller('notifications')
@UseGuards(JWTAuthGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  async create(
    @Body() createNotificationDto: CreateNotificationDto,
    @Req() req,
  ) {
    return successResponse(
      await this.notificationsService.create(
        +req.user['userId'],
        createNotificationDto,
      ),
      'Notification created successfully',
    );
  }

  @Get()
  async getUserNotifications(@Req() req) {
    return successResponse(
      await this.notificationsService.getUserNotifications(+req.user['userId']),
      'Notifications retrieved successfully',
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return successResponse(
      await this.notificationsService.findOneOrFail(+id),
      'Notification retrieved successfully',
    );
  }

  @Patch(':id')
  async markAsRead(@Param('id') id: string) {
    return successResponse(
      await this.notificationsService.markAsRead(+id),
      'Notification marked as read successfully',
    );
  }

  @Delete('cancelNotification')
  async cancelNotification(@Query('scheduleId') scheduleId: number) {
    return successResponse(
      await this.notificationsService.cancelNotification(+scheduleId),
      'Notification canceled successfully',
    );
  }
}
