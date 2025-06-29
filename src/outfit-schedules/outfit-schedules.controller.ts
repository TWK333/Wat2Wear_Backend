import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { OutfitSchedulesService } from './outfit-schedules.service';
import { CreateOutfitScheduleDto } from './dto/create-outfit-schedule.dto';
import { UpdateOutfitScheduleDto } from './dto/update-outfit-schedule.dto';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';

@Controller('outfit-schedules')
@UseGuards(JWTAuthGuard)
export class OutfitSchedulesController {
  constructor(
    private readonly outfitSchedulesService: OutfitSchedulesService,
  ) {}

  @Post()
  create(@Body() createOutfitScheduleDto: CreateOutfitScheduleDto) {
    return this.outfitSchedulesService.create(createOutfitScheduleDto);
  }

  @Get()
  findAll() {
    return this.outfitSchedulesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.outfitSchedulesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateOutfitScheduleDto: UpdateOutfitScheduleDto,
  ) {
    return this.outfitSchedulesService.update(+id, updateOutfitScheduleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.outfitSchedulesService.remove(+id);
  }
}
