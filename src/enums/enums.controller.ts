import { Controller, Get } from '@nestjs/common';
import { EnumsService } from './enums.service';
import { successResponse } from '../helper/response';

@Controller('enums')
export class EnumsController {
  constructor(private readonly enumsService: EnumsService) {}

  @Get()
  async getAllEnums() {
    return successResponse(
      await this.enumsService.getAllEnums(),
      'Enums retrieved successfully',
    );
  }
}
