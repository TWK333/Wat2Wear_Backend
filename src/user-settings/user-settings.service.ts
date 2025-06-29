import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserSettingDto } from './dto/update-user-setting.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserSetting } from './entities/user-setting.entity';
import { Equal, Repository } from 'typeorm';

@Injectable()
export class UserSettingsService {
  constructor(
    @InjectRepository(UserSetting)
    private readonly userSettingRepository: Repository<UserSetting>,
  ) {}

  async create(id: number, createUserSetting: any) {
    const userSetting = this.userSettingRepository.create({
      user: { id },
      ...createUserSetting,
    });

    return await this.userSettingRepository.save(userSetting);
  }

  async findOrCreateDefaultByUserId(id: number) {
    const userSettings = await this.userSettingRepository.findOne({
      where: { user: { id: Equal(id) } },
    });

    if (userSettings) {
      return userSettings;
    }

    return await this.create(id, {
      allowNotification: false,
    });
  }

  async update(id: number, updateUserSettingDto: UpdateUserSettingDto) {
    const userSetting = await this.userSettingRepository.findOne({
      where: { user: { id: Equal(id) } },
    });

    if (!userSetting) {
      throw new NotFoundException('User settings not found');
    }

    return await this.userSettingRepository.update(
      userSetting.id,
      updateUserSettingDto,
    );
  }
}
