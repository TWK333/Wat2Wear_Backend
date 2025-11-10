import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOutfitScheduleDto } from './dto/create-outfit-schedule.dto';
import { OutfitSchedule } from './entities/outfit-schedule.entity';
import { Equal, IsNull, MoreThanOrEqual, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { NotificationType } from '../notifications/enums/notificationType.enum';
import { NotificationsService } from '../notifications/notifications.service';
import { handleErrorResponse } from '../helper/errorResponse';

@Injectable()
export class OutfitSchedulesService {
  constructor(
    @InjectRepository(OutfitSchedule)
    private readonly outfitScheduleRepository: Repository<OutfitSchedule>,
    private readonly notificationService: NotificationsService,
  ) {}

  async create(
    userId: number,
    outfitId: number,
    createOutfitScheduleDto: CreateOutfitScheduleDto,
  ) {
    try {
      const scheduleDate = new Date(createOutfitScheduleDto.scheduleDate);
      // Force it to be 8:00 AM local time
      scheduleDate.setHours(8, 0, 0, 0);

      const now = new Date();

      // If scheduleDate already passed, push forward 1 hour
      if (scheduleDate <= now) {
        scheduleDate.setTime(now.getTime() + 60 * 60 * 1000);
      }

      // Check if the date is already scheduled an outfit
      // const existingSchedule = await this.findByUserIdAndDate(
      //   userId,
      //   scheduleDate,
      // );

      // if (existingSchedule) {
      //   throw new BadRequestException(`OutfitSchedule is already exists`);
      // }

      return await this.outfitScheduleRepository.manager.transaction(
        async (entityManager) => {
          const outfitSchedule = entityManager.create(OutfitSchedule, {
            scheduleDate: scheduleDate,
            outfit: { id: outfitId },
            user: { id: userId },
          });
          const saved = await entityManager.save(outfitSchedule);

          const notification = {
            scheduleId: outfitSchedule.id,
            type: NotificationType.OUTFIT_REMINDER,
            sentAt: scheduleDate,
          };

          await this.notificationService.sendNotification(
            userId,
            notification,
            entityManager,
          );

          return await entityManager.findOne(OutfitSchedule, {
            where: { id: Equal(saved.id) },
            relations: ['outfit', 'outfit.clothingItems'],
          });
        },
      );
    } catch (error) {
      handleErrorResponse(error);
    }
  }

  findAll(userId: number) {
    return this.outfitScheduleRepository.find({
      relations: ['outfit', 'outfit.clothingItems'],
      withDeleted: true,
      order: { scheduleDate: 'ASC' },
      where: {
        user: { id: Equal(userId) },
        deletedAt: IsNull(),
      },
    });
  }

  findOne(id: number) {
    return this.outfitScheduleRepository.findOne({
      where: { id: Equal(id) },
    });
  }

  async findOneOrFail(id: number) {
    return this.findOne(id).then((result) => {
      if (!result) {
        throw new NotFoundException(`OutfitSchedule with id ${id} not found`);
      }
      return result;
    });
  }

  findByUserId(userId: number) {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0); // Set time to the start of the day
    return this.outfitScheduleRepository.find({
      where: {
        user: { id: Equal(userId) },
        scheduleDate: MoreThanOrEqual(today),
      },
      relations: ['outfit', 'outfit.clothingItems'],
      order: { scheduleDate: 'ASC' },
    });
  }

  async findByUserIdOrFail(userId: number) {
    return this.findByUserId(userId).then((result) => {
      if (!result || result.length === 0) {
        throw new NotFoundException(
          `OutfitSchedule with userId ${userId} not found`,
        );
      }
      return result;
    });
  }

  findByUserIdAndDate(userId: number, date: Date) {
    return this.outfitScheduleRepository.findOne({
      where: { user: { id: Equal(userId) }, scheduleDate: Equal(date) },
      relations: ['outfit', 'outfit.clothingItems'],
    });
  }

  async findByUserIdAndDateOrFail(userId: number, date: Date) {
    return this.findByUserIdAndDate(userId, date).then((result) => {
      if (!result) {
        throw new NotFoundException(
          `OutfitSchedule with the user and date not found`,
        );
      }
      return result;
    });
  }

  async update(id: number, outfitId: number) {
    const outfitScheduled = await this.findOneOrFail(id);
    return await this.outfitScheduleRepository.update(outfitScheduled.id, {
      outfit: { id: outfitId },
    });
  }

  async remove(id: number) {
    return await this.outfitScheduleRepository.manager.transaction(
      async (entityManager) => {
        const outfitScheduled = await this.findOneOrFail(id);

        const now = new Date();
        // Only cancel notification if it hasn't been sent yet
        if (outfitScheduled.scheduleDate > now) {
          await this.notificationService.cancelNotification(outfitScheduled.id);
        }

        return await entityManager.softDelete(
          OutfitSchedule,
          outfitScheduled.id,
        );
      },
    );
  }
}
