import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Outfit } from '../../outfits/entities/outfit.entity';
import { User } from '../../users/entities/user.entity';
import { Notification } from '../../notifications/entities/notification.entity';

@Entity({ name: 'outfit_schedules' })
export class OutfitSchedule {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'timestamp', nullable: false })
  scheduleDate: Date;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  @OneToOne(() => Notification, (notification) => notification.outfitSchedule)
  notification: Notification;

  @ManyToOne(() => User, (user) => user.outfitSchedules)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @ManyToOne(() => Outfit, (outfit) => outfit.outfitSchedules)
  @JoinColumn({ name: 'outfit_id', referencedColumnName: 'id' })
  outfit: Outfit;
}
