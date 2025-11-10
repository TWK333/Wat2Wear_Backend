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
import { OutfitSchedulesService } from './outfit-schedules.service';
import { CreateOutfitScheduleDto } from './dto/create-outfit-schedule.dto';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';
import { successResponse } from '../helper/response';

@Controller('outfit-schedules')
@UseGuards(JWTAuthGuard)
export class OutfitSchedulesController {
  constructor(
    private readonly outfitSchedulesService: OutfitSchedulesService,
  ) {}

  @Post(':outfitId')
  async create(
    @Param('outfitId') outfitId: number,
    @Body() createOutfitScheduleDto: CreateOutfitScheduleDto,
    @Req() req,
  ) {
    return successResponse(
      await this.outfitSchedulesService.create(
        +req.user['userId'],
        outfitId,
        createOutfitScheduleDto,
      ),
      'Outfit schedule created successfully',
    );
  }

  @Get()
  async findAll(@Req() req) {
    return successResponse(
      await this.outfitSchedulesService.findAll(+req.user['userId']),
      'Outfit schedules retrieved successfully',
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return successResponse(
      await this.outfitSchedulesService.findOneOrFail(+id),
      'Outfit schedule retrieved successfully',
    );
  }

  @Get('user/all')
  async findByUserId(@Req() req) {
    return successResponse(
      await this.outfitSchedulesService.findByUserId(+req.user['userId']),
      'Outfit schedules retrieved successfully',
    );
  }

  @Get('user/:date')
  async findByUserIdAndDate(@Query('date') date: Date, @Req() req) {
    return successResponse(
      await this.outfitSchedulesService.findByUserIdAndDateOrFail(
        +req.user['userId'],
        date,
      ),
      'Outfit schedule retrieved successfully',
    );
  }

  @Patch(':id/update/:outfitId')
  async update(@Param('id') id: string, @Param('outfitId') outfitId: string) {
    return successResponse(
      await this.outfitSchedulesService.update(+id, +outfitId),
      'Outfit schedule updated successfully',
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return successResponse(
      await this.outfitSchedulesService.remove(+id),
      'Outfit schedule removed successfully',
    );
  }
}
