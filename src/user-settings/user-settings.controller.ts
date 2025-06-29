import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  Req,
} from '@nestjs/common';
import { UserSettingsService } from './user-settings.service';
import { UpdateUserSettingDto } from './dto/update-user-setting.dto';
import { successResponse } from '../helper/response';

@Controller('user-settings')
export class UserSettingsController {
  constructor(private readonly userSettingsService: UserSettingsService) {}

  @Get(':id')
  async findOrCreateDefaultById(@Req() req) {
    return successResponse(
      await this.userSettingsService.findOrCreateDefaultByUserId(
        +req.user['userId'],
      ),
      'User settings retrieved successfully',
    );
  }

  @Patch(':id')
  async update(@Req() req, @Body() updateUserSettingDto: UpdateUserSettingDto) {
    return successResponse(
      await this.userSettingsService.update(
        +req.user['userId'],
        updateUserSettingDto,
      ),
      'User settings updated successfully',
    );
  }
}
