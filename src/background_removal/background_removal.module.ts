import { Module } from '@nestjs/common';
import { BackgroundRemovalService } from './background_removal.service';
import { BackgroundRemovalController } from './background_removal.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [BackgroundRemovalController],
  providers: [BackgroundRemovalService],
  exports: [BackgroundRemovalService],
})
export class BackgroundRemovalModule {}
