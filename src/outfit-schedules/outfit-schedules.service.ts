import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOutfitScheduleDto } from './dto/create-outfit-schedule.dto';
import { OutfitSchedule } from './entities/outfit-schedule.entity';
import { Equal, MoreThanOrEqual, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class OutfitSchedulesService {
  constructor(
    @InjectRepository(OutfitSchedule)
    private readonly outfitScheduleRepository: Repository<OutfitSchedule>,
  ) {}

  async create(
    userId: number,
    outfitId: number,
    createOutfitScheduleDto: CreateOutfitScheduleDto,
  ) {
    // Check if the date is already scheduled an outfit
    await this.findByUserIdAndDateOrFail(
      userId,
      createOutfitScheduleDto.scheduleDate,
    );

    const outfitSchedule = this.outfitScheduleRepository.create({
      ...createOutfitScheduleDto,
      outfit: { id: outfitId },
      user: { id: userId },
    });

    // TO-DO: Create a notification for the user

    return await this.outfitScheduleRepository.save(outfitSchedule);
  }

  findAll() {
    return this.outfitScheduleRepository.find({
      relations: ['outfit', 'outfit.clothingItems'],
      order: { scheduleDate: 'ASC' },
    });
  }

  findOne(id: number) {
    return this.outfitScheduleRepository.findOne({
      where: { id: Equal(id) },
    });
  }

  findOneOrFail(id: number) {
    const result = this.findOne(id);
    if (!result) {
      throw new NotFoundException(`OutfitSchedule with id ${id} not found`);
    }
    return result;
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

  findByUserIdOrFail(userId: number) {
    const result = this.findByUserId(userId);
    if (!result) {
      throw new NotFoundException(
        `OutfitSchedule with userId ${userId} not found`,
      );
    }
    return result;
  }

  findByUserIdAndDate(userId: number, date: Date) {
    return this.outfitScheduleRepository.findOne({
      where: { user: { id: Equal(userId) }, scheduleDate: Equal(date) },
      relations: ['outfit', 'outfit.clothingItems'],
    });
  }

  findByUserIdAndDateOrFail(userId: number, date: Date) {
    const result = this.findByUserIdAndDate(userId, date);
    if (!result) {
      throw new NotFoundException(
        `OutfitSchedule with the user and date not found`,
      );
    }
    return result;
  }

  async update(id: number, outfitId: number) {
    await this.findOneOrFail(id);
    return await this.outfitScheduleRepository.update(id, {
      outfit: { id: outfitId },
    });
  }

  async remove(id: number) {
    await this.findOneOrFail(id);
    return await this.outfitScheduleRepository.softDelete(id);
  }
}
