import { Exclude } from 'class-transformer';
import { Outfit } from 'src/outfits/entities/outfit.entity';
import { UserSetting } from 'src/user-settings/entities/user-setting.entity';
import { Notification } from 'src/notifications/entities/notification.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OutfitSchedule } from 'src/outfit-schedules/entities/outfit-schedule.entity';
import { ClothingItem } from 'src/clothing-items/entities/clothing-item.entity';
@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  email: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, nullable: false })
  password: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  imagePath: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  imageFileId: string;

  @Column({ type: 'jsonb', nullable: true })
  details?: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  @OneToOne(() => UserSetting, (userSettings) => userSettings.user)
  settings: UserSetting;

  @OneToMany(() => Outfit, (outfit) => outfit.user)
  outfits?: Outfit[];

  @OneToMany(() => ClothingItem, (clothingItem) => clothingItem.user)
  clothingItems?: ClothingItem[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications?: Notification[];

  @OneToMany(() => OutfitSchedule, (outfitSchedule) => outfitSchedule.user)
  outfitSchedules?: OutfitSchedule[];
}
