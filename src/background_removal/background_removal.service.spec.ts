import { Test, TestingModule } from '@nestjs/testing';
import { BackgroundRemovalService } from './background_removal.service';

describe('BackgroundRemovalService', () => {
  let service: BackgroundRemovalService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BackgroundRemovalService],
    }).compile();

    service = module.get<BackgroundRemovalService>(BackgroundRemovalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
