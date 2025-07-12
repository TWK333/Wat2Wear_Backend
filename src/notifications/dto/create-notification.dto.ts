import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';
import { NotificationType } from '../enums/notificationType.enum';

export class CreateNotificationDto {
  @ApiProperty({ required: true, enum: NotificationType })
  @IsNotEmpty({ message: 'type is required' })
  @IsEnum(NotificationType, {
    message: 'type must be a valid NotificationType',
  })
  type: NotificationType;

  @ApiProperty({ required: true, type: 'string' })
  @IsNotEmpty({ message: 'title is required' })
  @IsString({ message: 'title must be a string' })
  title: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsNotEmpty({ message: 'message is required' })
  @IsString({ message: 'message must be a string' })
  message: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsNotEmpty({ message: 'onesignalId is required' })
  @IsString({ message: 'onesignalId must be a string' })
  onesignalId: string;

  @ApiProperty({ required: false, type: 'number' })
  @IsNumber({}, { message: 'scheduleId must be a number' })
  scheduleId?: number;

  @ApiProperty({ required: false, type: Date })
  @IsDate({ message: 'sentAt must be a valid date' })
  sentAt?: Date;
}
