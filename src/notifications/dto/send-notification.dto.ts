import { OmitType } from '@nestjs/swagger';
import { CreateNotificationDto } from './create-notification.dto';

export class SendNotificationDto extends OmitType(CreateNotificationDto, [
  'title',
  'message',
  'onesignalId',
] as const) {}
