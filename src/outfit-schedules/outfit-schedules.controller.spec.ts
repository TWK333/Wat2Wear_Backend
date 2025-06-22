import { Test, TestingModule } from '@nestjs/testing';
import { OutfitSchedulesController } from './outfit-schedules.controller';
import { OutfitSchedulesService } from './outfit-schedules.service';

describe('OutfitSchedulesController', () => {
  let controller: OutfitSchedulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OutfitSchedulesController],
      providers: [OutfitSchedulesService],
    }).compile();

    controller = module.get<OutfitSchedulesController>(
      OutfitSchedulesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
