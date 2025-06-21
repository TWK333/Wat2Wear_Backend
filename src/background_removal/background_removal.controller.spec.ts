import { Test, TestingModule } from '@nestjs/testing';
import { BackgroundRemovalController } from './background_removal.controller';
import { BackgroundRemovalService } from './background_removal.service';

describe('BackgroundRemovalController', () => {
  let controller: BackgroundRemovalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BackgroundRemovalController],
      providers: [BackgroundRemovalService],
    }).compile();

    controller = module.get<BackgroundRemovalController>(
      BackgroundRemovalController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
