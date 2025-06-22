import { OutfitSchedule } from '../../outfit-schedules/entities/outfit-schedule.entity';
import { User } from '../../users/entities/user.entity';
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
@Entity({ name: 'notifications' })
export class Notification {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ length: 255, nullable: false })
  type: string;

  @Column({ length: 255, nullable: false })
  message: string;

  @Column({ type: 'date', nullable: true })
  setAt: Date;

  @Column({ type: 'boolean', default: false })
  isRead: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  @ManyToOne(() => User, (user) => user.notifications)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @OneToOne(
    () => OutfitSchedule,
    (outfitSchedule) => outfitSchedule.notification,
  )
  @JoinColumn({ name: 'schedule_id', referencedColumnName: 'id' })
  outfitSchedule?: OutfitSchedule;
}
