import { Test, TestingModule } from '@nestjs/testing';
import { OutfitSchedulesService } from './outfit-schedules.service';

describe('OutfitSchedulesService', () => {
  let service: OutfitSchedulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OutfitSchedulesService],
    }).compile();

    service = module.get<OutfitSchedulesService>(OutfitSchedulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
