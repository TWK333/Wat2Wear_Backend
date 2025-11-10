import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Notification } from './entities/notification.entity';
import {
  Between,
  EntityManager,
  Equal,
  IsNull,
  LessThanOrEqual,
  Repository,
} from 'typeorm';
import {
  DefaultApi,
  Notification as OneSignalNotification,
} from '@onesignal/node-onesignal';
import getNotificationContent from './helper/getNotificationContent';
import { ConfigService } from '@nestjs/config';
import { SendNotificationDto } from './dto/send-notification.dto';
import { handleErrorResponse } from '../helper/errorResponse';
import { WeatherEnum } from '../weather-forecasts/enums/weather.enum';
import { NotificationType } from './enums/notificationType.enum';

@Injectable()
export class NotificationsService {
  private appId: string;

  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
    @Inject('ONESIGNAL') private readonly oneSignalClient: DefaultApi,
    private readonly configService: ConfigService,
  ) {
    this.appId = this.configService.get<string>('ONESIGNAL_APP_ID');
  }

  async create(userId: number, createNotificationDto: CreateNotificationDto) {
    const notification = this.notificationRepository.create({
      isRead: false,
      user: { id: userId },
      outfitSchedule: { id: createNotificationDto?.scheduleId },
      ...createNotificationDto,
    });
    return await this.notificationRepository.save(notification);
  }

  // Notification for sending a instant notification to a user
  // or to all users
  // or to schedule a notification for a specific date
  async sendNotification(
    userId: number,
    sendNotificationDto: SendNotificationDto,
    entityManager?: EntityManager,
    sendAll?: boolean,
    weatherCondition?: WeatherEnum,
  ) {
    try {
      const repo = entityManager
        ? entityManager.getRepository(Notification)
        : this.notificationRepository;

      if (sendNotificationDto.type === NotificationType.WEATHER_ALERTS) {
        const now = new Date();
        const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);

        // Block if we've already sent one in the last 2 hours
        const alreadySent = await repo.findOne({
          where: {
            user: { id: Equal(userId) },
            type: Equal(NotificationType.WEATHER_ALERTS),
            sentAt: Between(twoHoursAgo, now),
            deletedAt: IsNull(), // ignore soft-deleted rows
          },
        });

        if (alreadySent) {
          // Skip sending & saving a duplicate
          return;
        }
      }

      // Get the notification title and message based on the type
      const { title, message } = await getNotificationContent(
        sendNotificationDto.type,
        weatherCondition,
      );

      if (!title || !message) {
        throw new NotFoundException('Notification content not found');
      }
      // OneSignalNotification
      const oneSignalNotification: any = {
        contents: { en: message }, // Set the message content
        headings: { en: title }, // Set the title
        included_segments: sendAll ? ['All'] : [], // Include all segments if sendAll is true
        app_id: this.appId, // Set the OneSignal app ID
        // Deprecated: use include_aliases instead, but this is still working
        // include_external_user_ids: sendAll ? undefined : [userId.toString()], // Use userId as external_id if sendAll is false
        include_aliases: sendAll
          ? undefined
          : { external_id: [userId.toString()] },
        filters: [
          {
            field: 'tag',
            key: 'notifications_enabled',
            relation: '=',
            value: 'true',
          },
        ],
        target_channel: sendAll ? undefined : 'push',
        send_after: sendNotificationDto.sentAt
          ? sendNotificationDto.sentAt.toISOString() // Schedule the notification if sentAt is provided
          : undefined,
      };

      const result = await this.oneSignalClient.createNotification(
        oneSignalNotification,
      );

      if (!result.id) {
        // Since not all users are enabled for the notification, can't proceed further
        return;
      }

      const onesignalId = result.id;

      if (!onesignalId) {
        throw new NotFoundException('Failed to send notification');
      }

      const notification = await repo.save(
        repo.create({
          isRead: false,
          user: { id: userId },
          outfitSchedule: { id: sendNotificationDto.scheduleId },
          ...sendNotificationDto,
          title,
          message,
          onesignalId,
        }),
      );
      return notification;
    } catch (error) {
      handleErrorResponse(error);
    }
  }

  findOne(id: number) {
    return this.notificationRepository.findOne({
      where: {
        id: Equal(id),
      },
    });
  }

  async findOneOrFail(id: number) {
    return this.findOne(id).then((result) => {
      if (!result) {
        throw new NotFoundException(`Notification with id ${id} not found`);
      }
      return result;
    });
  }

  findOneByScheduleId(scheduleId: number) {
    return this.notificationRepository.findOne({
      where: { outfitSchedule: { id: Equal(scheduleId) } },
    });
  }

  async findOneByScheduleIdOrFail(scheduleId: number) {
    return this.findOneByScheduleId(scheduleId).then((result) => {
      if (!result) {
        throw new NotFoundException(
          `Notification with scheduleId ${scheduleId} not found`,
        );
      }
      return result;
    });
  }

  // Find All Notifications
  async getUserNotifications(userId: number) {
    const today = new Date();
    today.setUTCHours(23, 59, 59, 999);
    return await this.notificationRepository.find({
      where: { user: { id: Equal(userId) }, sentAt: LessThanOrEqual(today) },
      order: { createdAt: 'DESC' },
    });
  }

  async markAsRead(id: number) {
    await this.findOneOrFail(id);
    return await this.notificationRepository.update(id, { isRead: true });
  }

  async getUnreadCount(userId: number) {
    return await this.notificationRepository.count({
      where: { user: { id: Equal(userId) }, isRead: Equal(false) },
    });
  }

  async cancelNotification(scheduleId: number) {
    try {
      const notification = await this.findOneByScheduleIdOrFail(scheduleId);
      await this.oneSignalClient.cancelNotification(
        this.appId,
        notification.onesignalId,
      );
      return await this.notificationRepository.softDelete(notification.id);
    } catch (error) {
      handleErrorResponse(error);
    }
  }
}
